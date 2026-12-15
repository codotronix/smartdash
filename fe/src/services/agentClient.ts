import { getStoredToken, IS_STATIC_DEMO } from "./apiClient";
import type {
  IAgentChatResponse,
  IAgentMessage,
  IAgentUiContext,
} from "../types/agent";

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

function buildHeaders(extra?: Record<string, string>): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...extra,
  };
  const token = getStoredToken();
  if (token && !IS_STATIC_DEMO) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function simulatedStaticResponse(
  message: string,
  uiContext: IAgentUiContext,
  threadId: string | null,
): IAgentChatResponse {
  const tid = threadId ?? "static-demo-thread";
  const lower = message.toLowerCase();

  if (
    lower.includes("transfer") ||
    lower.includes("aet-402") ||
    lower.includes("stockout")
  ) {
    return {
      threadId: tid,
      toolsCalled: ["get_sku_stockout_risks", "draft_inter_hub_transfer"],
      groundingStatus: "static_demo",
      answer: [
        `**Offline Static Demo** · Page: \`${uiContext.pageTitle ?? uiContext.pageId}\``,
        "",
        "- **SKU:** `AET-402` (Merino Wool Overcoat)",
        "- **Location:** Rotterdam EU Hub (`142` units · `2.4` days cover · **Critical**)",
        "- **Action:** Drafted an inter-hub transfer of **800 units** from **Newark Hub** (`920` units on hand) for your approval.",
      ].join("\n"),
      hitlProposal: {
        proposalId: "trf-static-demo",
        type: "inventory_transfer",
        status: "pending",
        sku: "AET-402",
        productName: "Merino Wool Overcoat",
        fromWarehouse: "Newark Hub",
        toWarehouse: "Rotterdam EU Hub",
        quantity: 800,
        rationale: "Prevent weekend stockout in Rotterdam EU Hub",
      },
    };
  }

  return {
    threadId: tid,
    toolsCalled: ["get_user_scope_and_context", "get_revenue_and_kpi_summary"],
    groundingStatus: "static_demo",
    answer: [
      `**Offline Static Demo** · Page: **${uiContext.pageTitle ?? uiContext.pageId}** · Timeline: \`${uiContext.dateRange}\``,
      "",
      "You are viewing the static GitHub Pages showcase.",
      "",
      "- **Live App + AI Backend:** [barick-smartdash.onrender.com](https://barick-smartdash.onrender.com/)",
      "- **Local Setup:** See `docs/demo.md` to connect the FastAPI + OpenRouter backend for live LangGraph multi-agent queries.",
    ].join("\n"),
    hitlProposal: null,
  };
}

export async function sendAgentChatStream(
  payload: {
    threadId: string | null;
    message: string;
    uiContext: IAgentUiContext;
  },
  onStatus?: (statusMessage: string) => void,
  signal?: AbortSignal,
  onToken?: (delta: string) => void,
): Promise<IAgentChatResponse> {
  if (IS_STATIC_DEMO) {
    onStatus?.("Running in static showcase mode...");
    await new Promise((r) => setTimeout(r, 250));
    return simulatedStaticResponse(
      payload.message,
      payload.uiContext,
      payload.threadId,
    );
  }

  const response = await fetch(`${API_BASE}/api/v1/agent/chat/stream`, {
    method: "POST",
    headers: buildHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok || !response.body) {
    throw new Error(`Assistant request failed (${response.status})`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finalResponse: IAgentChatResponse | null = null;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const rawJson = line.slice(6).trim();
      if (!rawJson) continue;
      const evt = JSON.parse(rawJson) as {
        type: "status" | "token" | "answer" | "error" | "done";
        message?: string;
        delta?: string;
      } & Partial<IAgentChatResponse>;

      if (evt.type === "status" && evt.message) {
        onStatus?.(evt.message);
      } else if (evt.type === "token" && evt.delta) {
        onToken?.(evt.delta);
      } else if (evt.type === "error") {
        throw new Error(evt.message ?? "Agent error");
      } else if (evt.type === "answer") {
        finalResponse = {
          threadId: evt.threadId ?? payload.threadId ?? "",
          answer: evt.answer ?? "",
          toolsCalled: evt.toolsCalled ?? [],
          groundingStatus: evt.groundingStatus ?? "grounded",
          hitlProposal: evt.hitlProposal ?? null,
        };
      }
    }
  }

  if (!finalResponse) {
    throw new Error("Assistant stream ended without an answer.");
  }
  return finalResponse;
}

export async function fetchAgentHistory(
  threadId: string,
  signal?: AbortSignal,
): Promise<IAgentMessage[]> {
  if (IS_STATIC_DEMO) return [];
  const res = await fetch(
    `${API_BASE}/api/v1/agent/history/${encodeURIComponent(threadId)}`,
    {
      headers: buildHeaders(),
      signal,
    },
  );
  if (!res.ok) return [];
  const data = (await res.json()) as { messages?: IAgentMessage[] };
  return data.messages ?? [];
}

export async function resolveHitlProposal(
  proposalId: string,
  decision: "approved" | "rejected",
): Promise<{ proposalId: string; status: "approved" | "rejected" }> {
  if (IS_STATIC_DEMO) {
    return { proposalId, status: decision };
  }

  const res = await fetch(
    `${API_BASE}/api/v1/agent/hitl/${encodeURIComponent(proposalId)}/resolve`,
    {
      method: "POST",
      headers: buildHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ decision }),
    },
  );

  if (!res.ok) {
    let detail = `Failed to resolve proposal (${res.status})`;
    try {
      const body = (await res.json()) as { detail?: string };
      if (body.detail) detail = body.detail;
    } catch {
      // ignore
    }
    throw new Error(detail);
  }

  return (await res.json()) as {
    proposalId: string;
    status: "approved" | "rejected";
  };
}
