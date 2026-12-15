import json
from typing import Annotated, Any, Literal, TypedDict
import operator

from langchain_core.language_models.chat_models import BaseChatModel
from langchain_core.messages import AIMessage, BaseMessage, HumanMessage, SystemMessage, ToolMessage
from langchain_core.runnables import RunnableConfig
from langgraph.graph import END, START, StateGraph
from pydantic import BaseModel, Field

from app.agent.guardrails import (
    check_input_safety,
    format_ui_context_prefix,
    scrub_sensitive_output,
    verify_groundedness,
)
from app.agent.llm import create_chat_model
from app.agent.tools import DOC_TOOLS, OPS_TOOLS, REVENUE_TOOLS, AgentRuntimeContext


class SupervisorRoute(BaseModel):
    next_worker: Literal[
        "revenue_analyst",
        "ops_analyst",
        "app_guide",
        "abstain",
        "synthesizer",
    ] = Field(description="Which specialist to invoke next, 'abstain' if unanswerable, or 'synthesizer' when ready to answer.")
    task_instruction: str = Field(description="Concise instruction for the chosen specialist or reason for abstention.")


class AgentState(TypedDict):
    user_query: str
    ui_context: dict[str, Any]
    messages: Annotated[list[BaseMessage], operator.add]
    specialist_notes: Annotated[list[str], operator.add]
    raw_tool_evidence: Annotated[list[dict[str, Any]], operator.add]
    tool_names: Annotated[list[str], operator.add]
    hitl_proposal: dict[str, Any] | None
    next_agent: str
    task_instruction: str
    hop_count: int
    blocked_reason: str | None
    grounding_status: str
    final_answer: str


def _run_specialist(
    model: BaseChatModel,
    tools: list[Any],
    system_prompt: str,
    state: AgentState,
    config: RunnableConfig,
) -> dict[str, Any]:
    tool_map = {t.name: t for t in tools}
    bound = model.bind_tools(tools)

    local_messages: list[BaseMessage] = [
        SystemMessage(content=system_prompt),
        *state["messages"][-8:],
        HumanMessage(content=f"Specialist task: {state['task_instruction']}"),
    ]

    collected_evidence: list[dict[str, Any]] = []
    called_tools: list[str] = []
    hitl_proposal = state.get("hitl_proposal")

    for _ in range(3):
        ai_msg = bound.invoke(local_messages, config=config)
        local_messages.append(ai_msg)
        tool_calls = getattr(ai_msg, "tool_calls", None) or []
        if not tool_calls:
            break

        for tc in tool_calls:
            tname = tc["name"]
            targs = tc.get("args") or {}
            tool_fn = tool_map.get(tname)
            if not tool_fn:
                output: Any = {"error": f"Unknown tool {tname}"}
            else:
                output = tool_fn.invoke(targs, config=config)

            called_tools.append(tname)
            if isinstance(output, dict):
                collected_evidence.append({"tool": tname, "result": output})
                if "hitlProposal" in output:
                    hitl_proposal = output["hitlProposal"]

            local_messages.append(
                ToolMessage(content=json.dumps(output, default=str), tool_call_id=tc["id"])
            )

    summary_text = local_messages[-1].content if local_messages else ""
    if not isinstance(summary_text, str):
        summary_text = str(summary_text)

    return {
        "specialist_notes": [summary_text],
        "raw_tool_evidence": collected_evidence,
        "tool_names": called_tools,
        "hitl_proposal": hitl_proposal,
        "hop_count": state.get("hop_count", 0) + 1,
    }


def build_agent_graph(
    primary_model: BaseChatModel | None = None,
    fast_model: BaseChatModel | None = None,
):
    def get_primary() -> BaseChatModel:
        return primary_model or create_chat_model("primary")

    def get_fast() -> BaseChatModel:
        return fast_model or create_chat_model("fast")

    def input_guardrail_node(state: AgentState) -> dict[str, Any]:
        is_safe, reason = check_input_safety(state["user_query"])
        if not is_safe:
            refusal = (
                "I cannot process that request. I can only assist with authorized SmartDash "
                "retail analytics, store/warehouse telemetry, and SmartDash app guidance."
            )
            return {
                "blocked_reason": reason,
                "grounding_status": "blocked",
                "final_answer": refusal,
                "next_agent": "blocked",
            }

        prefix = format_ui_context_prefix(state.get("ui_context"))
        contextual_msg = HumanMessage(content=f"{prefix}\n\nUser question: {state['user_query']}")
        return {
            "blocked_reason": None,
            "messages": [contextual_msg],
            "hop_count": 0,
        }

    def supervisor_node(state: AgentState, config: RunnableConfig) -> dict[str, Any]:
        if state.get("blocked_reason"):
            return {"next_agent": "blocked"}

        if state.get("hop_count", 0) >= 3:
            return {"next_agent": "synthesizer", "task_instruction": "Synthesize collected findings."}

        notes_summary = "\n".join(f"- {n[:500]}" for n in state.get("specialist_notes", [])) or "None yet"
        sys_msg = SystemMessage(
            content=(
                "You are the SmartDash Retail AI Supervisor. Route the user's question to the right specialist:\n"
                "- 'revenue_analyst': ANY question about revenue/order/KPI metrics—including 'help me understand' or 'what does <metric> mean' (gross revenue, total orders, Blended AOV, return rate, store/country comparisons)—as well as live values or trends, so you can ground the explanation in the user's actual numbers. Never answer metric questions from memory.\n"
                "- 'ops_analyst': ANY question about operational metrics (including 'help me understand' for footfall, dwell time, checkout queue SLA, IoT/camera/RFID health, e-commerce funnel, warehouse SLA, SKU stockouts) or drafting HITL inter-hub transfers.\n"
                "- 'app_guide': conceptual questions ONLY about SmartDash platform features, navigation, RBAC roles, timeline filters, or UI architecture that do not refer to a specific live KPI.\n"
                "- 'abstain': if the question asks for external/non-existent data (competitors, employee salaries, customer PII) that no specialist tool can answer.\n"
                "- 'synthesizer': ONLY after specialist notes contain verified tool outputs covering the user's question.\n"
                f"Collected specialist notes so far:\n{notes_summary}"
            )
        )
        router = get_fast().with_structured_output(SupervisorRoute)
        decision = router.invoke([sys_msg, *state["messages"][-6:]], config=config)
        if isinstance(decision, dict):
            decision = SupervisorRoute(**decision)
        return {
            "next_agent": decision.next_worker,
            "task_instruction": decision.task_instruction,
        }

    def revenue_analyst_node(state: AgentState, config: RunnableConfig) -> dict[str, Any]:
        prompt = (
            "You are the Revenue & Store Analyst for SmartDash. ALWAYS call tools to retrieve metrics "
            "for the user's active scope and timeline. Never invent numbers. If a tool returns RBAC_DENIED, "
            "report that access restriction clearly."
        )
        return _run_specialist(get_primary(), REVENUE_TOOLS, prompt, state, config)

    def ops_analyst_node(state: AgentState, config: RunnableConfig) -> dict[str, Any]:
        prompt = (
            "You are the Operations, IoT & Supply Chain Analyst for SmartDash. ALWAYS call tools for "
            "footfall, queue SLA, hardware/sensor health, e-commerce funnels, warehouse SLAs, SKU stockouts, "
            "or drafting HITL transfers (`draft_inter_hub_transfer`). Never guess metrics."
        )
        return _run_specialist(get_primary(), OPS_TOOLS, prompt, state, config)

    def app_guide_node(state: AgentState, config: RunnableConfig) -> dict[str, Any]:
        prompt = (
            "You are the SmartDash Platform & App Guide. Always call `search_app_documentation` and "
            "`get_user_scope_and_context` to explain SmartDash features, active page cards, metric definitions, "
            "and RBAC rules accurately. NEVER invent example numbers, currencies, or arrow indicators (like ¥125.30); "
            "explain concepts qualitatively only."
        )
        return _run_specialist(get_fast(), DOC_TOOLS, prompt, state, config)

    def verifier_and_synthesizer_node(state: AgentState, config: RunnableConfig) -> dict[str, Any]:
        if state.get("next_agent") == "abstain":
            msg = (
                "I don't have access to data or tools to answer that question reliably. "
                "I can help with authorized store/country revenue, footfall, sensor health, "
                "e-commerce funnels, warehouse SKU stockouts, drafting inter-hub transfers, or SmartDash app features."
            )
            return {
                "grounding_status": "abstained",
                "final_answer": msg,
                "messages": [AIMessage(content=msg)],
            }

        evidence = state.get("raw_tool_evidence", [])
        notes = state.get("specialist_notes", [])
        if not evidence and not notes:
            msg = "I could not retrieve verified telemetry for that request. Please rephrase or check your active scope."
            return {
                "grounding_status": "abstained",
                "final_answer": msg,
                "messages": [AIMessage(content=msg)],
            }

        # Check if any tool returned RBAC_DENIED
        denied_msgs = [
            e["result"].get("message")
            for e in evidence
            if isinstance(e.get("result"), dict) and e["result"].get("status") == "RBAC_DENIED"
        ]
        if denied_msgs and len(denied_msgs) == len(evidence):
            answer = denied_msgs[0]
            return {
                "grounding_status": "rbac_enforced",
                "final_answer": answer,
                "messages": [AIMessage(content=answer)],
            }

        doc_tool_names = {"search_app_documentation", "get_user_scope_and_context"}
        called_tools = set(state.get("tool_names", []))
        has_telemetry_evidence = bool(called_tools - doc_tool_names)

        if has_telemetry_evidence:
            mode_instruction = (
                "Cite exact figures as returned. Do not fabricate numbers, store names, or capabilities, "
                "and NEVER compute or estimate derived breakdowns not explicitly present in the tool outputs. "
                "If the user asks for a breakdown or metric that is not in the tool outputs, say honestly and "
                "simply (e.g., 'Sorry, I don't have that breakdown in my telemetry data') and only share "
                "exact figures that actually appear in the tool outputs."
            )
        else:
            mode_instruction = (
                "No live telemetry tools were called for this conceptual question. Explain clearly; if you "
                "include an illustrative example with sample numbers, explicitly label it as an illustrative "
                "example and never present example numbers as the user's live dashboard data."
            )

        synth_prompt = SystemMessage(
            content=(
                "You are Ana, SmartDash's friendly, sharp AI Analytics Assistant. Write a clear, concise, "
                "warm yet data-driven answer using ONLY the verified tool evidence and specialist notes below. "
                f"{mode_instruction}\n\n"
                f"Specialist Notes:\n{chr(10).join(notes)}\n\n"
                f"Raw Tool Evidence:\n{json.dumps(evidence, default=str)[:6000]}"
            )
        )
        draft_msg = get_primary().invoke([synth_prompt, HumanMessage(content=state["user_query"])], config=config)
        draft_text = draft_msg.content if isinstance(draft_msg.content, str) else str(draft_msg.content)
        draft_text = scrub_sensitive_output(draft_text)

        grounding_status, missing = verify_groundedness(draft_text, evidence)
        if grounding_status == "unverified" and missing:
            if not has_telemetry_evidence:
                warning_note = (
                    "\n\n> **Note (Illustrative Example):** Any figures above are illustrative examples "
                    "only—not live telemetry from your dashboard. Ask me to *\"Fetch my current [metric]\"* "
                    "if you'd like exact live numbers."
                )
                return {
                    "grounding_status": "illustrative",
                    "final_answer": f"{draft_text.rstrip()}{warning_note}",
                    "messages": [AIMessage(content=f"{draft_text.rstrip()}{warning_note}")],
                }

            abstain_msg = (
                "Sorry, I don't have verified data for that specific breakdown or metric right now, "
                "so I can't give you exact numbers for it. Try asking for a metric shown on your "
                "dashboard cards, or check the card directly on your screen."
            )
            return {
                "grounding_status": "abstained",
                "final_answer": abstain_msg,
                "messages": [AIMessage(content=abstain_msg)],
            }

        return {
            "grounding_status": grounding_status,
            "final_answer": draft_text,
            "messages": [AIMessage(content=draft_text)],
        }

    graph = StateGraph(AgentState)
    graph.add_node("input_guardrail", input_guardrail_node)
    graph.add_node("supervisor", supervisor_node)
    graph.add_node("revenue_analyst", revenue_analyst_node)
    graph.add_node("ops_analyst", ops_analyst_node)
    graph.add_node("app_guide", app_guide_node)
    graph.add_node("verifier", verifier_and_synthesizer_node)

    graph.add_edge(START, "input_guardrail")
    graph.add_conditional_edges(
        "input_guardrail",
        lambda s: "end" if s.get("blocked_reason") else "supervisor",
        {"end": END, "supervisor": "supervisor"},
    )
    graph.add_conditional_edges(
        "supervisor",
        lambda s: s["next_agent"],
        {
            "revenue_analyst": "revenue_analyst",
            "ops_analyst": "ops_analyst",
            "app_guide": "app_guide",
            "abstain": "verifier",
            "synthesizer": "verifier",
        },
    )
    graph.add_edge("revenue_analyst", "supervisor")
    graph.add_edge("ops_analyst", "supervisor")
    graph.add_edge("app_guide", "supervisor")
    graph.add_edge("verifier", END)

    return graph.compile()
