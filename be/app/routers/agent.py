from datetime import UTC, datetime
import json
import time
from typing import Any, Literal
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from langchain_core.messages import AIMessage, BaseMessage, HumanMessage
from langsmith import tracing_context
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.agent.graph import build_agent_graph
from app.agent.llm import configure_langsmith_env, is_llm_configured
from app.agent.tools import AgentRuntimeContext
from app.auth import get_current_user
from app.database import get_db
from app.models import (
    AgentAuditLog,
    AgentMessage,
    AgentThread,
    OperationalEvent,
    TransferProposal,
    User,
    Warehouse,
    WarehouseSkuInventory,
)

router = APIRouter(prefix="/api/v1/agent", tags=["agent"])

NODE_STATUS_LABELS = {
    "input_guardrail": "Checking RBAC & safety guardrails...",
    "supervisor": "Ana is planning the analysis...",
    "revenue_analyst": "Querying Revenue & Store Analyst...",
    "ops_analyst": "Querying Operations & Supply Chain Analyst...",
    "app_guide": "Checking SmartDash documentation...",
    "verifier": "Verifying factual groundedness...",
}


class UiContextPayload(BaseModel):
    pageId: str = "executive-overview"
    pageTitle: str | None = None
    visibleCards: list[str] = Field(default_factory=list)
    dateRange: str = "30D"
    countryCode: str | None = None
    storeId: str | None = None


class AgentChatRequest(BaseModel):
    threadId: str | None = None
    message: str
    uiContext: UiContextPayload = Field(default_factory=UiContextPayload)


class HitlDecisionRequest(BaseModel):
    decision: Literal["approved", "rejected"]


def _get_or_create_thread(db: Session, user: User, thread_id: str | None) -> AgentThread:
    if thread_id:
        existing = db.get(AgentThread, thread_id)
        if existing:
            if existing.user_id != user.id:
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Thread belongs to another user")
            return existing
    new_id = thread_id or f"thr-{uuid.uuid4().hex[:10]}"
    thread = AgentThread(id=new_id, user_id=user.id, title="Ana · SmartDash Assistant")
    db.add(thread)
    db.commit()
    return thread


def _load_history_messages(db: Session, thread_id: str) -> list[BaseMessage]:
    rows = (
        db.query(AgentMessage)
        .filter(AgentMessage.thread_id == thread_id)
        .order_by(AgentMessage.id.asc())
        .all()
    )
    history: list[BaseMessage] = []
    for r in rows[-12:]:
        if r.role == "user":
            history.append(HumanMessage(content=r.content))
        else:
            history.append(AIMessage(content=r.content))
    return history


def _build_graph_input(payload: AgentChatRequest, history: list[BaseMessage], ui_dict: dict[str, Any]) -> dict[str, Any]:
    return {
        "user_query": payload.message,
        "ui_context": ui_dict,
        "messages": history,
        "specialist_notes": [],
        "raw_tool_evidence": [],
        "tool_names": [],
        "hitl_proposal": None,
        "next_agent": "",
        "task_instruction": "",
        "hop_count": 0,
        "blocked_reason": None,
        "grounding_status": "grounded",
        "final_answer": "",
    }


def _persist_turn(
    db: Session,
    user: User,
    thread: AgentThread,
    payload: AgentChatRequest,
    ui_dict: dict[str, Any],
    result: dict[str, Any],
    start_ts: float,
) -> dict[str, Any]:
    answer = result.get("final_answer") or "Unable to generate response."
    tools_called = list(dict.fromkeys(result.get("tool_names", [])))
    grounding_status = result.get("grounding_status", "grounded")
    hitl_proposal = result.get("hitl_proposal")
    blocked_reason = result.get("blocked_reason")
    elapsed_ms = int((time.perf_counter() - start_ts) * 1000)

    db.add(AgentMessage(thread_id=thread.id, role="user", content=payload.message, ui_context=ui_dict))
    db.add(
        AgentMessage(
            thread_id=thread.id,
            role="assistant",
            content=answer,
            ui_context=ui_dict,
            tool_names=tools_called,
            grounding_status=grounding_status,
            hitl_proposal_id=hitl_proposal["proposalId"] if hitl_proposal else None,
        )
    )
    db.add(
        AgentAuditLog(
            user_id=user.id,
            user_role=user.role,
            page_slug=payload.uiContext.pageId,
            tools_called=tools_called,
            grounding_status=grounding_status,
            blocked_reason=blocked_reason,
            latency_ms=elapsed_ms,
        )
    )
    thread.updated_at = datetime.now(UTC)
    db.commit()

    return {
        "threadId": thread.id,
        "answer": answer,
        "toolsCalled": tools_called,
        "groundingStatus": grounding_status,
        "hitlProposal": hitl_proposal,
        "uiContext": ui_dict,
    }


def _run_agent_turn(
    db: Session,
    user: User,
    payload: AgentChatRequest,
    compiled_graph: Any | None = None,
) -> dict[str, Any]:
    start_ts = time.perf_counter()
    thread = _get_or_create_thread(db, user, payload.threadId)
    history = _load_history_messages(db, thread.id)
    ui_dict = payload.uiContext.model_dump()

    if compiled_graph is None and not is_llm_configured():
        return {
            "threadId": thread.id,
            "answer": (
                "SmartDash AI Assistant requires `OPENROUTER_API_KEY` to be configured on the backend. "
                "Set `OPENROUTER_API_KEY` (and optional `OPENROUTER_MODEL`) in your environment and retry."
            ),
            "toolsCalled": [],
            "groundingStatus": "unconfigured",
            "hitlProposal": None,
            "uiContext": ui_dict,
        }

    graph = compiled_graph or build_agent_graph()
    runtime = AgentRuntimeContext(db=db, user=user, ui_context=ui_dict)
    config = {
        "configurable": {"runtime": runtime},
        "metadata": {
            "user_id": user.id,
            "role": user.role,
            "page_slug": payload.uiContext.pageId,
            "date_range": payload.uiContext.dateRange,
        },
        "tags": [f"role:{user.role}", f"page:{payload.uiContext.pageId}"],
    }

    tracing_enabled = configure_langsmith_env()
    with tracing_context(enabled=tracing_enabled):
        result = graph.invoke(_build_graph_input(payload, history, ui_dict), config=config)

    return _persist_turn(db, user, thread, payload, ui_dict, result, start_ts)


@router.post("/chat")
def agent_chat(
    payload: AgentChatRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    return _run_agent_turn(db, user, payload)


@router.post("/chat/stream")
def agent_chat_stream(
    payload: AgentChatRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    def event_stream():
        start_ts = time.perf_counter()
        thread = _get_or_create_thread(db, user, payload.threadId)
        history = _load_history_messages(db, thread.id)
        ui_dict = payload.uiContext.model_dump()

        if not is_llm_configured():
            unconf = {
                "threadId": thread.id,
                "answer": (
                    "SmartDash AI Assistant requires `OPENROUTER_API_KEY` to be configured on the backend. "
                    "Set `OPENROUTER_API_KEY` (and optional `OPENROUTER_MODEL`) in your environment and retry."
                ),
                "toolsCalled": [],
                "groundingStatus": "unconfigured",
                "hitlProposal": None,
                "uiContext": ui_dict,
            }
            yield f"data: {json.dumps({'type': 'answer', **unconf})}\n\n"
            yield 'data: {"type": "done"}\n\n'
            return

        graph = build_agent_graph()
        runtime = AgentRuntimeContext(db=db, user=user, ui_context=ui_dict)
        config = {
            "configurable": {"runtime": runtime},
            "metadata": {
                "user_id": user.id,
                "role": user.role,
                "page_slug": payload.uiContext.pageId,
                "date_range": payload.uiContext.dateRange,
            },
            "tags": [f"role:{user.role}", f"page:{payload.uiContext.pageId}"],
        }

        accumulated: dict[str, Any] = {
            "tool_names": [],
            "hitl_proposal": None,
            "grounding_status": "grounded",
            "blocked_reason": None,
            "final_answer": "",
        }

        try:
            tracing_enabled = configure_langsmith_env()
            with tracing_context(enabled=tracing_enabled):
                for update in graph.stream(
                    _build_graph_input(payload, history, ui_dict),
                    config=config,
                    stream_mode="updates",
                ):
                    for node_name, node_out in update.items():
                        status_label = NODE_STATUS_LABELS.get(node_name)
                        if status_label:
                            yield f"data: {json.dumps({'type': 'status', 'message': status_label})}\n\n"

                        if isinstance(node_out, dict):
                            if node_out.get("tool_names"):
                                accumulated["tool_names"].extend(node_out["tool_names"])
                                yield f"data: {json.dumps({'type': 'status', 'message': 'Tools: ' + ', '.join(node_out['tool_names'])})}\n\n"
                            if node_out.get("hitl_proposal"):
                                accumulated["hitl_proposal"] = node_out["hitl_proposal"]
                            if node_out.get("grounding_status"):
                                accumulated["grounding_status"] = node_out["grounding_status"]
                            if node_out.get("blocked_reason") is not None:
                                accumulated["blocked_reason"] = node_out["blocked_reason"]
                            if node_out.get("final_answer"):
                                accumulated["final_answer"] = node_out["final_answer"]

            res = _persist_turn(db, user, thread, payload, ui_dict, accumulated, start_ts)

            # Stream verified answer progressively in smooth chunks
            answer_text = res["answer"]
            words = answer_text.split(" ")
            chunk_size = 4
            for i in range(0, len(words), chunk_size):
                piece = " ".join(words[i : i + chunk_size])
                if i + chunk_size < len(words):
                    piece += " "
                yield f"data: {json.dumps({'type': 'token', 'delta': piece})}\n\n"
                time.sleep(0.015)

            yield f"data: {json.dumps({'type': 'answer', **res})}\n\n"
        except Exception as exc:
            yield f"data: {json.dumps({'type': 'error', 'message': str(exc)})}\n\n"
        yield 'data: {"type": "done"}\n\n'

    return StreamingResponse(event_stream(), media_type="text/event-stream")


@router.get("/history/{thread_id}")
def get_thread_history(
    thread_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    thread = db.get(AgentThread, thread_id)
    if not thread or thread.user_id != user.id:
        return {"threadId": thread_id, "messages": []}

    rows = (
        db.query(AgentMessage)
        .filter(AgentMessage.thread_id == thread_id)
        .order_by(AgentMessage.id.asc())
        .all()
    )
    messages = []
    for r in rows:
        hitl = None
        if r.hitl_proposal_id:
            prop = db.get(TransferProposal, r.hitl_proposal_id)
            if prop:
                src_wh = db.get(Warehouse, prop.from_warehouse_id)
                dst_wh = db.get(Warehouse, prop.to_warehouse_id)
                hitl = {
                    "proposalId": prop.id,
                    "type": "inventory_transfer",
                    "status": prop.status,
                    "sku": prop.sku,
                    "fromWarehouse": src_wh.name if src_wh else prop.from_warehouse_id,
                    "toWarehouse": dst_wh.name if dst_wh else prop.to_warehouse_id,
                    "quantity": prop.quantity,
                    "rationale": prop.rationale,
                }
        messages.append({
            "id": str(r.id),
            "role": r.role,
            "content": r.content,
            "toolsCalled": r.tool_names or [],
            "groundingStatus": r.grounding_status,
            "hitlProposal": hitl,
            "uiContext": r.ui_context or {},
        })
    return {"threadId": thread.id, "messages": messages}


@router.post("/hitl/{proposal_id}/resolve")
def resolve_hitl_proposal(
    proposal_id: str,
    payload: HitlDecisionRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    if user.role == "store_manager":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Store Managers cannot approve inter-hub transfers",
        )

    proposal = db.get(TransferProposal, proposal_id)
    if not proposal:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Proposal not found")
    if proposal.status != "pending":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=f"Proposal already {proposal.status}")

    proposal.status = payload.decision
    proposal.resolved_by_user_id = user.id
    proposal.resolved_at = datetime.now(UTC)

    if payload.decision == "approved":
        src_inv = (
            db.query(WarehouseSkuInventory)
            .filter(
                WarehouseSkuInventory.warehouse_id == proposal.from_warehouse_id,
                WarehouseSkuInventory.sku == proposal.sku,
            )
            .first()
        )
        dst_inv = (
            db.query(WarehouseSkuInventory)
            .filter(
                WarehouseSkuInventory.warehouse_id == proposal.to_warehouse_id,
                WarehouseSkuInventory.sku == proposal.sku,
            )
            .first()
        )
        if src_inv:
            src_inv.on_hand = max(0, src_inv.on_hand - proposal.quantity)
            src_inv.days_cover = round(max(1.0, src_inv.on_hand / 60.0), 1)
        if dst_inv:
            dst_inv.on_hand += proposal.quantity
            dst_inv.days_cover = round(dst_inv.on_hand / 60.0, 1)
            dst_inv.risk_status = "Healthy" if dst_inv.days_cover >= 10 else "Low"

        dst_wh = db.get(Warehouse, proposal.to_warehouse_id)
        db.add(
            OperationalEvent(
                country_code=dst_wh.country_code if dst_wh else None,
                store_id=None,
                actor=f"HITL Approved ({user.name})",
                action="executed transfer",
                target=f"{proposal.quantity} units {proposal.sku} → {dst_wh.name if dst_wh else proposal.to_warehouse_id}",
                timestamp_label="Just now",
                tone="positive",
            )
        )

    db.commit()
    return {
        "proposalId": proposal.id,
        "status": proposal.status,
        "sku": proposal.sku,
        "quantity": proposal.quantity,
    }
