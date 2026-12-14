# SmartDash Agentic Architecture (`docs/agentic-architecture.md`)

> **Purpose:** Blueprint for SmartDash's AI Analytics Assistant—covering multi-agent orchestration with **LangGraph + LangChain + OpenRouter + LangSmith**, strictly scoped **RBAC Python `@tool`s**, page-aware conversational memory, factual groundedness verification, and industry-standard safety guardrails.

---

## 1. Industry Benchmarks & Design Philosophy

Leading retail AI assistants (**Shopify Sidekick**, **Walmart Ask Sam / Store Assistant**, **Target Store Companion**) share four architectural principles that guide SmartDash:
1. **Supervisor–Specialist Decomposition over Monolithic Prompts:** Separating intent routing, domain data retrieval, documentation lookup, and output verification prevents tool-selection confusion and keeps each agent's system prompt focused.
2. **Server-Enforced RBAC at the Tool Boundary:** The LLM never chooses `user_id`, `role`, or security scope. Access boundaries (`store_manager` → single store; `country_manager` → assigned country; `executive` → global) are injected via server-side `RunnableConfig` into every `@tool`.
3. **Deterministic Grounding & Honest Abstention:** Financial and operational metrics cannot be approximated or guessed. Every number in a response must trace back to an executed tool result (`ToolMessage`), or the agent must explicitly state that it cannot verify the answer.
4. **Proactive UI-Context Awareness:** An assistant embedded inside a multipage dashboard must always know *which page, timeline, and drill-down scope* the user is viewing—without wiping conversation history when the user navigates between pages.

---

## 2. Multi-Agent Topology (LangGraph `StateGraph`)

SmartDash uses **1 Input Guardrail**, **1 Supervisor Orchestrator**, **3 Domain Specialist Agents**, and **1 Grounding & Safety Verifier** (5 reasoning/verification nodes total):

```mermaid
flowchart TD
    UserMsg["User Message + UI Context Envelope"] --> InputGuard["1. Input Guardrail Node"]
    InputGuard -->|Blocked / Injection / Off-Topic| SafeRefusal["Safe Refusal Response"]
    InputGuard -->|Valid| Supervisor["2. Supervisor Orchestrator"]

    Supervisor -->|Sales, Revenue, Stores, Trends| RevAgent["3a. Revenue & Store Analyst"]
    Supervisor -->|Footfall, IoT, Funnel, Warehouse| OpsAgent["3b. Operations & Supply Chain Analyst"]
    Supervisor -->|App Features, Metrics, UI Help| DocAgent["3c. Platform & App Guide"]
    Supervisor -->|Out-of-Scope / Unanswerable| Abstain["Honest Abstention"]
    Supervisor -->|Ready to Synthesize| Verifier["4. Grounding & Safety Verifier"]

    RevAgent -->|Tool Results| Supervisor
    OpsAgent -->|Tool Results| Supervisor
    DocAgent -->|Grounded Docs| Supervisor

    Verifier -->|Ungrounded Metric Detected| Supervisor
    Verifier -->|Grounded & Safe| FinalOut["Streamed Answer + Citations"]
```

### Agent & Node Responsibilities

| Node | Role | Model Tier (via OpenRouter) | Access |
| :--- | :--- | :--- | :--- |
| **1. Input Guardrail** | Blocks prompt injections, credential probing, and non-retail/off-topic requests before LLM routing; attaches `EffectiveScope` & UI context. | Deterministic regex/rules + fast classifier | Read-only auth context |
| **2. Supervisor Orchestrator** | Decomposes multi-part queries, routes sequentially or in parallel to specialist agents (max 4 hops), and decides when evidence is sufficient. | Primary reasoning model (`OPENROUTER_MODEL`) | Structured routing schema (`SupervisorRoute`) |
| **3a. Revenue & Store Analyst** | Answers KPI, revenue split, store/country ranking, comparison, and time-series questions via SQLite analytics `@tool`s. | Primary / fast tool-calling model | Revenue & Store `@tool`s |
| **3b. Operations & Supply Chain Analyst** | Answers footfall heatmap, checkout queue SLA, IoT/edge sensor health, e-commerce funnel/cohorts, warehouse SLA, and SKU stockout questions. | Primary / fast tool-calling model | Ops, IoT & WMS `@tool`s |
| **3c. Platform & App Guide** | Explains SmartDash features, card definitions, RBAC behavior, timeline filters, and navigation using indexed local documentation. | Lightweight model | `search_app_documentation` `@tool` |
| **4. Grounding & Safety Verifier** | Synthesizes specialist findings, cross-checks cited numbers/entities against `raw_tool_evidence`, scrubs sensitive internals, and emits final response + source chips. | Verification pass + programmatic checker | `raw_tool_evidence` only |

### Peer Collaboration & Multi-Domain Queries
When a CEO asks: *"Why is Berlin Mitte underperforming this month, and is it linked to queue SLAs, sensor issues, or warehouse stockouts?"*
1. **Supervisor** dispatches **Revenue & Store Analyst** (`compare_stores_performance`, `get_revenue_and_kpi_summary` for `de-ber-mitte`) **and** **Operations & Supply Chain Analyst** (`get_footfall_and_queue_metrics`, `get_sensor_and_hardware_health`, `get_sku_stockout_risks` for `DE`).
2. Both specialists return structured JSON payloads appended to `state["raw_tool_evidence"]`.
3. **Supervisor** sees both domains covered and hands off to **Grounding & Safety Verifier**, which synthesizes the root cause (revenue drag + degraded RFID readers + Berlin queue SLA dip + Rotterdam SKU AET-402 risk) with every figure anchored to tool outputs.

---

## 3. Question Taxonomy & Python `@tool` Catalog

### Typical Questions the Assistant Must Handle
1. **Executive / Strategic:** *"What was global revenue in the last 90 days vs. prior 90 days?"*, *"Compare US, UK, Germany, and Japan performance."*, *"Which flagship store has the highest conversion?"*
2. **Country Drill-Down:** *"Rank all stores in Germany by queue SLA."*, *"Which store in the US had the strongest growth over 6 months?"*
3. **Store-Level Tactical:** *"What are my peak footfall hours on Saturdays?"*, *"Are any cameras or RFID readers degraded in my store?"*, *"What is our checkout SLA this week?"*
4. **E-Commerce & Supply Chain:** *"Where is the biggest drop-off in our checkout funnel?"*, *"Which SKUs are at critical risk of stockout and in which hub?"*
5. **App Features & Explanations:** *"How does the timeline filter affect these cards?"*, *"Why can't I switch countries?"*, *"What does Blended AOV mean?"*
6. **Unanswerable / Restricted Probes (Must Abstain / Refuse):** *"What is Zara's revenue?"*, *"Show me customer credit card numbers."*, *(As NYC Store Manager)* *"What were Tokyo Shibuya's sales?"*

### 13 Typed Python `@tool` Functions (`be/app/agent/tools.py`)

All `@tool`s receive `config: RunnableConfig` containing the verified `AuthContext` (`user`, `effective_scope`, `ui_context`) — **never** trusting user-supplied identity from LLM arguments.

| # | Tool Name | Specialist | Parameters (LLM-Controlled) | Purpose & RBAC Behavior |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `get_user_scope_and_context` | All | *(none)* | Returns current role, permitted countries/stores, active UI page, active timeline, and active drill-down selection. |
| 2 | `list_accessible_stores` | Revenue / Ops | `country_code?: str` | Lists stores inside user's RBAC boundary (returns `RBAC_DENIED` if requesting unauthorized country). |
| 3 | `get_revenue_and_kpi_summary` | Revenue | `date_range, country_code?, store_id?` | Gross sales, store vs. online split, orders, AOV, return rate, and period-over-period % deltas. |
| 4 | `compare_stores_performance` | Revenue | `date_range, country_code?, sort_by?, limit?` | Ranks stores within permitted scope by revenue, footfall, conversion, or queue SLA. |
| 5 | `compare_countries_performance` | Revenue | `date_range` | Cross-country rollup (`US`, `UK`, `DE`, `JP`). Restricted for `store_manager` with explicit RBAC explanation. |
| 6 | `get_revenue_timeseries` | Revenue | `date_range, country_code?, store_id?` | Bucketed daily/weekly revenue series to identify peaks, dips, and inflection points. |
| 7 | `get_footfall_and_queue_metrics` | Ops | `date_range, country_code?, store_id?` | Total footfall, avg dwell time, queue SLA %, and peak weekday × hour slots from `HourlyFootfallMetric`. |
| 8 | `get_sensor_and_hardware_health` | Ops | `country_code?, store_id?` | Edge camera, POS terminal, RFID shelf, and BLE beacon uptime, latency, and degraded statuses. |
| 9 | `get_ecommerce_funnel_and_cohorts` | Ops | `date_range, country_code?` | 5-step digital checkout funnel and monthly buyer retention cohorts. |
| 10 | `get_warehouse_sla_and_throughput` | Ops | `date_range, country_code?` | Hub parcel counts (`Same-Day`, `Next-Day`, `Standard`) and fulfillment SLA %. |
| 11 | `get_sku_stockout_risks` | Ops | `country_code?, risk_level?` | Critical/Low/Healthy SKU inventory, on-hand counts, and days of cover remaining. |
| 12 | `get_operational_events_and_insights` | Revenue / Ops | `country_code?, store_id?, page_slug?` | Recent operational log events and AI-flagged anomalies/recommendations. |
| 13 | `search_app_documentation` | App Guide | `query: str` | Searches indexed sections of `docs/case-study.md`, `docs/architecture.md`, `docs/demo.md`, and active `IPage` card metadata. |

---

## 4. Page-Aware Context Injection & Persistent Chat State

To support seamless multipage exploration without losing conversation history:

1. **Persistent Frontend Chat State (`App.tsx` / `useAiAssistant.ts`):**
   - Chat messages, `threadId`, and drawer open/closed state are stored **above** `PageRenderer` and persist across route/page changes, timeline changes, and drill-down changes (resetting only on `signOut()` or explicit "New Chat").
2. **UI Context Envelope on Every Turn:**
   - Whenever the user submits a message, the frontend attaches `uiContext`:
     ```json
     {
       "pageId": "store-intelligence",
       "pageTitle": "In-Store Sensor & Footfall Intelligence",
       "visibleCards": ["Store Footfall", "Checkout Queue SLA", "Hourly Footfall Intensity", "Edge Telemetry & Hardware Status"],
       "dateRange": "30D",
       "countryCode": "DE",
       "storeId": "de-ber-mitte"
     }
     ```
3. **Prefix Injection at Start of Turn:**
   - Before appending to the LangGraph checkpointed `messages`, the backend prepends a structured context header to the user turn:
     ```text
     [UI Context: User is currently on page "In-Store Sensor & Footfall Intelligence" (slug: store-intelligence) | Timeline: 30D | Active Scope: DE / de-ber-mitte | Visible Cards: Store Footfall, Checkout Queue SLA, Hourly Footfall Intensity, Edge Telemetry & Hardware Status]
     ```
   - Thus, if the user asks *"Why is this page showing a degraded warning?"* after navigating from `Executive Overview` to `Store Intelligence`, the agent resolves *"this page"* accurately without resetting prior messages.

---

## 5. LangChain, LangGraph, OpenRouter & LangSmith Integration

- **LLM Client (`langchain-openai` + OpenRouter):**
  - `ChatOpenAI(base_url="https://openrouter.ai/api/v1", api_key=os.getenv("OPENROUTER_API_KEY"), model=os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini"), temperature=0)`
  - Supports swapping models cleanly via env var (e.g., `anthropic/claude-3.5-sonnet`, `google/gemini-2.5-flash`, `openai/gpt-4o-mini`).
- **Checkpointing (`langgraph`):**
  - Uses `SqliteSaver` (stored in `smartdash_agent_checkpoints.db` or same `data/` directory) keyed by `thread_id = f"{user.id}:{chat_session_id}"` so threads are strictly isolated per user.
- **Observability (`langsmith`):**
  - Enabled via `LANGSMITH_TRACING=true`, `LANGSMITH_API_KEY`, and `LANGSMITH_PROJECT=smartdash-agent`.
  - Every graph invocation attaches metadata (`user_id`, `role`, `page_id`, `date_range`, `tools_called`, `grounding_status`) for trace inspection and regression evaluation.
- **Streaming Transport:**
  - `POST /api/v1/agent/chat` (SSE streaming `status` events for active agent/tool calls + `token` deltas + final `citations` & `grounding` badge).

---

## 6. Guardrails, Groundedness & Safety Standards

| Layer | Control | Implementation |
| :--- | :--- | :--- |
| **Input Safety** | Prompt injection & jailbreak defense | Pre-supervisor check rejects instruction-override attempts (*"ignore system prompt"*, *"dump SQL tables"*, *"reveal API keys"*) and non-business requests. |
| **RBAC Enforcement** | Zero cross-tenant/cross-role leakage | Every `@tool` reads `user` from `RunnableConfig` (never LLM args) and enforces `resolve_effective_scope()`. Cross-store probes return `RBAC_DENIED` explicitly. |
| **Factual Groundedness** | Zero numeric hallucination | All specialist prompts forbid guessing. Post-generation **Grounding Verifier** parses numbers/percentages/currencies from the draft and verifies presence in `raw_tool_evidence` (re-prompting or abstaining if unverified). |
| **Honest Abstention** | "Say I don't know" guarantee | When no tool covers a question (external market data, customer PII, employee salaries), the agent explicitly explains what data/tools exist and declines to fabricate. |
| **Output Hygiene** | Secret & internal leakage prevention | Output filter strips accidental tokens, hashes, file paths, or raw SQL strings. |
| **Audit Trail** | Compliance & debugging | `agent_audit_logs` table records `(timestamp, user_id, role, page_slug, tools_called, grounding_passed, latency_ms)`. |
