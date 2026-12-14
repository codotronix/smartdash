# SmartDash Client Demo Script (`docs/demo.md`)

> **Goal:** Walk a stakeholder or client through SmartDash's config-driven architecture, 6-month global SQLite telemetry, RBAC role isolation, responsive viewport layouts, and memory-safe navigation in 10 minutes.

---

## 1. Starting the Full Stack Locally

### Terminal 1 — FastAPI + SQLite Backend (`be/`)
```sh
cd be
uv run python -m app.seed    # Seeds 180 days × 16 stores across 4 countries into smartdash.db
uv run uvicorn app.main:app --reload --port 8000
```
- Verify health: `http://localhost:8000/health`
- Interactive OpenAPI docs: `http://localhost:8000/docs`

### Terminal 2 — React + Vite Frontend (`fe/`)
```sh
cd fe
npm run dev
```
- Open `http://localhost:5173` (Vite automatically proxies `/api/*` to FastAPI on port `8000`).
- Optional Storybook component catalog: `cd fe && npm run storybook` (`http://localhost:6006`).

---

## 2. Live Demo Walkthrough

### Act 1: Global Executive (CEO) — `Maya Lin`
1. On the **Sign-In** screen, click **Maya Lin (Global CEO · Global Scope)**.
2. **Point out Call 1 → Call 2 → Call 3 in DevTools → Network:**
   - `GET /api/v1/global-elements` loads the Executive navigation (`Executive Overview`, `Store Intelligence`, `Operations` dropdown), user profile, and drill-down options (4 countries, 16 stores).
   - `GET /api/v1/pages/executive-overview` renders the responsive bento grid with skeleton loaders.
   - `POST /api/v1/retail/executive` fetches all 7 cards in **1 batched API call**.
3. **Timeline Filter:** Switch **Timeline** from `Last 30 Days` → `Last 6 Months (180D)` → `Last 7 Days`. Every KPI, delta badge, area curve, and store sparkline updates dynamically from the 180-day SQLite database.
4. **Global → Country → Store Drill-Down:**
   - Select **United States (US)** in **Active Scope** → metrics narrow to the 4 US stores.
   - Select **NYC SoHo Flagship** in the store dropdown → metrics drill down to that single store.
5. **Multipage & `AbortController`:** Open **Operations → Warehouse & Inventory** or rapidly click between nav items to show clean hash routing (`#/warehouse-inventory`) and in-flight cancellation.

### Act 2: Country Director — `Marcus Weber` (Germany)
1. Click **Sign out** in the top-right header.
2. Click **Marcus Weber (Germany Country Director · Country Scope)**.
3. **Highlight Role Differences:**
   - Notice his user preference automatically boots SmartDash in **Dark Mode** (`preferences.theme: "dark"`).
   - Notice the **Country** dropdown is locked (`Germany (DE)`), and the **Store** dropdown only lists the 4 German stores (`Berlin Mitte`, `Munich Maximilianstr.`, `Hamburg Jungfernstieg`, `Frankfurt Zeil`).
   - Notice the page itself uses the **Country Manager template** (`country-store-table`), featuring a sortable store-by-store comparison table and a Germany-specific AI warning about **Berlin Mitte queue SLA**.

### Act 3: Store Manager — `Claire Vance` (NYC SoHo)
1. Click **Sign out**, then click **Claire Vance (Store Manager · NYC SoHo)**.
2. **Highlight Strict RBAC & Tailored Page Templates:**
   - Her navigation bar changes completely (`My Store Pulse`, `Floor & Queue Ops`, `Local Stock & Feed`)—no corporate e-commerce funnel or global comparison views.
   - Both Country and Store selectors are locked to **United States / NYC SoHo Flagship**. Even if a client modifies the API payload in DevTools to request `jp-tok-shibuya`, the FastAPI backend clamps the query strictly to `us-nyc-soho`.

### Act 4: Responsive Layouts & Storybook Showcase
1. Resize the browser window below `400px` and between `400px–900px`: observe `PageRenderer`'s debug pill switching between `layout-mobile`, `layout-tablet`, and `layout-desktop` (`IPage.compositions`).
2. Click **Storybook** in the navigation bar (or open `http://localhost:6006`) to showcase all 17 standalone card templates, Light/Dark switcher, and interactive controls.

### Act 5: Ana — Agentic AI Assistant (LangGraph + OpenRouter + HITL)
1. Click **Ask Ana** in the header (configured via `ai-chat: { enabled: true, name: "Ana" }` in `/api/v1/global-elements`; keep `OPENROUTER_API_KEY` set in `be/.env` for live LLM reasoning).
2. **Page-Context Persistence:** On **Executive Overview**, ask *"Summarize gross sales and store performance for this timeline."* Then navigate to **Warehouse & Inventory** *without closing or resetting the chat*, and ask *"Which SKU on this page is at critical stockout risk?"* — notice the context banner updates automatically and answers from the active page.
3. **RBAC Enforcement:** Sign in as **Claire Vance (NYC Store Manager)** and ask *"What were Tokyo Shibuya's sales?"* — the tool returns `RBAC_DENIED`, and the assistant refuses cleanly without leaking data.
4. **Human-in-the-Loop (HITL) Execution:** As **Maya Lin (CEO)** on **Warehouse & Inventory**, click the suggested prompt *"Draft a transfer of 800 units of AET-402 from wh-us-newark to wh-de-rotterdam"*. Review the rendered **HITL Approval Card**, click **Approve & Execute**, and watch the **Critical SKU Stockout Watchlist** table and **Operational Log** update live from SQLite!
