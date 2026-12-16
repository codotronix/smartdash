# SmartDash — Execution Plan

> **Workflow rule:** Each main phase will be completed, verified, and paused for user review before starting the next phase.

---

## Phase 1: Static Frontend — Card Templates & Storybook

### 1.1 Project & Tooling Setup (`fe/`)
- [x] Scaffold Vite + React + TypeScript application inside `fe/`
- [x] Install and configure Storybook (React-Vite) inside `fe/`
- [x] Configure Tailwind CSS and CSS custom properties for design tokens (light & dark mode support)
- [x] Install icon and charting dependencies (`lucide-react`, `recharts`)
- [x] Set up clean folder structure (`src/types/`, `src/styles/`, `src/components/base/`, `src/components/cards/`, `src/stories/`, `src/mocks/`)
- [x] Verify `npm run dev` and `npm run storybook` start cleanly

### 1.2 TypeScript Architecture (`IBaseCard` & `ICardField`)
- [x] Define `ICardField<TValue>` with `name`, `type`, `value`, `styles?: { [cssProperty: string]: string }`, and optional display metadata
- [x] Define strongly-typed field-value interfaces (`ITextFieldValue`, `INumberFieldValue`, `ITrendFieldValue`, `ISparklineFieldValue`, `ILineChartFieldValue`, `IBarChartFieldValue`, `IRadialChartFieldValue`, `IDonutChartFieldValue`, `IFunnelFieldValue`, `IHeatmapFieldValue`, `IScatterFieldValue`, `ITableFieldValue`, `IActivityFeedFieldValue`, `IHealthStatusFieldValue`, etc.)
- [x] Define `IBaseCard` (`id`, `title`, `subtitle?`, `isCollapsible`, `defaultCollapsed?`, `isLoading?`, `error?`, `styles?`, `fields: ICardField[]`)
- [x] Define dedicated TypeScript interfaces for each of the 17 card templates, all extending `IBaseCard`

### 1.3 Design System & `BaseCard` Shell
- [x] Define intentional color palette (surface, border, text hierarchy, semantic status colors, and 6-color categorical chart palette) for both Light and Dark themes
- [x] Configure typography scale with tabular numerals (`tabular-nums`) for all metric values
- [x] Build `BaseCard` wrapper component supporting:
  - Header with title, subtitle, optional icon/badge, and collapsible toggle (`isCollapsible`)
  - Custom inline CSS style overrides (`styles`)
  - Responsive container behavior across mobile, tablet, and desktop breakpoints
  - Built-in Skeleton loading state, Empty state, and Error state
- [x] Add `BaseCard` Storybook stories (default, collapsible, loading, empty, error, custom styles)

### 1.4 KPI & Metric Card Templates (Batch 1)
- [x] **1. `KpiMetricCard`** — Hero KPI value, delta badge (positive/negative/neutral), comparison label, and optional inline sparkline
- [x] **2. `MultiMetricCard`** — 2–4 grouped sub-metrics in a responsive grid with hairline dividers
- [x] **3. `ComparisonMetricCard`** — Period-over-period or A/B comparison showing current vs. previous values and variance
- [x] **4. `ProgressGoalCard`** — Target/quota tracker with progress bar, percentage complete, and pace/status indicator
- [x] Create Storybook stories for Batch 1 with multiple realistic datasets (e.g., SaaS MRR, API latency, e-commerce conversion) and edge cases

### 1.5 Trend & Time-Series Card Templates (Batch 2)
- [x] **5. `LineAreaChartCard`** — Single or multi-series line/area chart with interactive tooltip, legend, and optional time-range pills
- [x] **6. `BarChartCard`** — Vertical or horizontal bar chart supporting standard, grouped, and stacked variants
- [x] **7. `SparklineListCard`** — Ranked list of items (pages, regions, endpoints) with inline sparklines and metric values
- [x] Create Storybook stories for Batch 2 with single-series, multi-series, stacked, and dense-data variations

### 1.6 Distribution & Composition Card Templates (Batch 3)
- [x] **8. `DonutPieChartCard`** — Donut/pie chart with center summary callout and interactive breakdown legend
- [x] **9. `RadialGaugeCard`** — Radial gauge/arc for scores, SLA compliance, or resource utilization with threshold coloring
- [x] **10. `RankedBreakdownCard`** — Horizontal proportional progress bars with labels, counts, and percentage share
- [x] Create Storybook stories for Batch 3 testing 2-segment, 6-segment, and threshold boundary states

### 1.7 Conversion, Retention & Correlation Card Templates (Batch 4)
- [x] **11. `FunnelCard`** — Multi-step conversion funnel showing volume, step conversion %, and drop-off indicators
- [x] **12. `HeatmapMatrixCard`** — 2D color-intensity matrix (e.g., hourly traffic by weekday or cohort retention) with hover details
- [x] **13. `ScatterBubbleCard`** — 2-axis scatter/bubble chart for correlation and outlier analysis
- [x] Create Storybook stories for Batch 4 with realistic product analytics and cohort datasets

### 1.8 Tabular, Activity, Health & Insight Card Templates (Batch 5)
- [x] **14. `DataTableCard`** — Compact responsive table with sortable columns, status badges, and right-aligned numeric columns
- [x] **15. `ActivityFeedCard`** — Chronological event/audit timeline with actor, action, severity dot, and relative timestamp
- [x] **16. `SystemHealthCard`** — Service/endpoint uptime & latency status grid (status indicator, uptime %, p95 latency)
- [x] **17. `InsightCalloutCard`** — Anomaly/insight highlight card with severity level, affected metric summary, and action button
- [x] Create Storybook stories for Batch 5 testing overflow, long text truncation, and different severity states

### 1.9 Phase 1 Verification & Review
- [x] Verify TypeScript compilation (`tsc --noEmit`) with zero errors
- [x] Verify Vite production build (`npm run build`) succeeds
- [x] Verify Storybook static build (`npm run build-storybook`) succeeds with all 17+ card stories
- [x] Review responsiveness across mobile, tablet, and desktop viewports in Storybook
- [x] **Pause for user review before Phase 2**

---

## Phase 2: Page Architecture, Case Study, Synthetic Data & Demo Pages in Storybook

### 2.1 Domain Case Study (`docs/case-study.md`)
- [x] Finalize primary demo domain (**Smart Retail — Omnichannel Store & Supply Chain Intelligence**)
- [x] Write `docs/case-study.md` documenting business context, personas (VP Retail Ops, Store Manager, E-Commerce Lead, Supply Chain Director), telemetry sources (POS, edge cameras, footfall sensors, mobile app, WMS), KPIs, and AI insight scenarios
- [x] Map each of the 4 dashboard pages and 17 card templates to concrete retail metrics

### 2.2 Page Architecture TypeScript Interfaces (`fe/src/types/page.ts`)
- [x] Define `CardTemplateId` union mapping all 17 card templates to a central `CARD_REGISTRY`
- [x] Define `IComponent` extending `IBaseCard` (`id`, `templateId`, `values`, `api`, `refreshIntervalSec?`)
- [x] Define `IPageRow` (`id`, `title?`, `subtitle?`, `componentIds`, `flexWidthRatio`, `gap?`, `isCollapsible?`)
- [x] Define `IPageLayout` (`id`, `name?`, `rowIds`)
- [x] Define `ViewportRangeKey` (`':400'`, `'400:768'`, `'768:1200'`, `'1200:'`, etc.) and `IPage` (`id`, `slug`, `title`, `subtitle?`, `compositions`, `layouts`, `rows`, `components`)
- [x] Add layout & ratio helpers (`resolveLayoutForWidth`, `parseFlexWidthRatio` → CSS Grid `fr` tracks)

### 2.3 Page Rendering Engine & Batched API Data Orchestrator (`fe/src/components/page/`)
- [x] Build `CardRenderer` component that resolves `templateId` from `CARD_REGISTRY` and merges `values` into `fields`
- [x] Build `PageRowRenderer` using CSS Grid (`grid-template-columns` from `flexWidthRatio`) with optional section header and collapsible row support
- [x] Build `PageRenderer` with responsive viewport detection (`ResizeObserver` / `window.innerWidth`) switching `IPageLayout` dynamically per `compositions`
- [x] Build `batchResolvePageData` utility that groups page components by unique `api` URL, batches field requests, and injects resolved `values` into each `IComponent` (backed by synthetic JSON in Phase 2, ready for FastAPI in Phase 3)

### 2.4 Deep Synthetic Data (`synthetic-data/`)
- [x] Create `synthetic-data/` at repository root (structured so it can later seed Python/FastAPI DB)
- [x] Generate realistic multi-store, multi-region retail datasets:
  - `stores.json` (global flagship & regional stores, sq.ft, footfall, conversion, revenue, sensor health)
  - `telemetry-hourly.json` (7×24 camera/footfall heatmap, queue wait times, edge device uptime)
  - `ecommerce-funnel.json` (app/web conversion steps, device share, referral channels, cohort retention)
  - `warehouse-inventory.json` (fulfillment SLAs, SKU stockout risks, restock activity feed, AI insights)
- [x] Create JSON-driven `IPage` definitions for 4 complete Smart Retail pages (with responsive layouts for `:400`, `400:900`, `900:1200`, `1200:`)

### 2.5 Multipage Shell & Demo Pages in Storybook
- [x] Build lightweight `DashboardShell` (responsive sidebar/top-nav page switcher + Light/Dark toggle + simulated viewport indicator)
- [x] Create Storybook stories for all 4 Smart Retail pages:
  - **Page 1:** Executive Omnichannel Overview
  - **Page 2:** In-Store Sensor & Footfall Intelligence
  - **Page 3:** E-Commerce & Conversion Funnel
  - **Page 4:** Warehouse & Inventory Operations
- [x] Add interactive Storybook tests verifying responsive layout switching across viewports and batched data injection

### 2.6 Phase 2 Verification & Review
- [x] Verify TypeScript compilation (`tsc --noEmit`), Vite build (`npm run build`), and Storybook build (`npm run build-storybook`)
- [x] Run Storybook tests (`npx storybook tools test run --changed`)
- [x] **Pause for user review before Phase 3**

---

## Phase 3: Config-Driven Architecture, Global Chrome & Standalone App

### 3.1 Global Config TypeScript Interfaces (`fe/src/types/global.ts`)
- [x] Define `INavItem` (`id`, `title`, `type: 'link' | 'callbackFn' | 'nesting'`, `value`, `data`, `icon?`, `badge?`) with JSON-serializable callback key support
- [x] Define `IHeader` (`logoSVG?`, `brandTitle?`, `showSearchbar?`, `nav`, `start`)
- [x] Define `IFooter` (`links`, `copyrightInfo?`)
- [x] Define `IUser` (`name`, `avatar`, `role`, `preferences`)
- [x] Define `IGlobalElements` (`header`, `footer`, `user?`)

### 3.2 Header & Footer Components + Storybook Stories (`fe/src/components/chrome/`)
- [x] Build `AppHeader` supporting custom/default SVG logo, top-level & nested (`nesting`) nav dropdowns, active item highlight, optional search bar, Light/Dark theme toggle, user profile chip, and responsive mobile menu
- [x] Build `AppFooter` supporting footer `NavItem[]` links and copyright text
- [x] Create Storybook stories for `AppHeader` and `AppFooter` covering nested menus, searchbar on/off, mobile drawer, and interactive `play` tests

### 3.3 Memory-Safe 3-Step Config Orchestrator (`AbortController`)
- [x] Update `batchResolvePageData` and `PageRenderer` to accept `AbortSignal` and `isDataLoading` (painting component skeleton loaders immediately after Call 2 returns while Call 3 is in-flight)
- [x] Build `useSmartDashApp` / `configApi` service implementing the 3-step boot & navigation flow:
  1. Fetch `IGlobalElements` → resolve `start` `NavItemId` (recursively if nested)
  2. Fetch `IPage` JSON structure (aborting any previous in-flight page or component calls)
  3. Paint page with card skeletons, then batch-fetch component data per unique `api` URL (with `AbortController` cancellation on rapid nav clicks and unmount)

### 3.4 Mock API JSONs & Standalone Vite App (`fe/src/App.tsx`)
- [x] Create `synthetic-data/global-elements.json` simulating the `/api/v1/global-elements` response (with nested nav, links, user profile, and footer)
- [x] Wire `fe/src/mocks/mockConfigApi.ts` with realistic simulated network latency & `AbortSignal` support for `global-elements`, `pages/:pageId`, and batched component endpoints
- [x] Build the full standalone JSON-driven React application in `fe/src/App.tsx` (and `fe/index.html` title/favicon)
- [x] Verify the live app via `npm run dev` / `npm run preview`

### 3.5 Phase 3 Verification & Review
- [x] Verify TypeScript (`tsc --noEmit`), Vite build (`npm run build`), and Storybook build (`npm run build-storybook`)
- [x] Run Storybook story tests (`npx storybook tools test run --changed`)
- [x] **Pause for user review before Phase 4**

---

## Phase 4: Python + FastAPI Backend, SQLite DB, RBAC Roles & 6-Month Global Scale

### 4.1 Architecture & Database Design (`docs/architecture.md` & `docs/case-study.md`)
- [x] Document the full SQLite relational + JSON-config DB schema (ERD + table definitions) in `docs/architecture.md`
- [x] Document the REST vs. GraphQL architectural decision for config-driven UI and AI Agent `@tool` integration
- [x] Expand `docs/case-study.md` with 4 countries (USA, UK, Germany, Japan), 16–20 global stores, 4 regional hubs, 6-month telemetry scale, and 3 RBAC role personas (`store_manager`, `country_manager`, `executive`)

### 4.2 FastAPI + SQLite Backend Foundation (`be/`)
- [x] Scaffold Python 3.14 + FastAPI + SQLAlchemy/SQLModel + Pydantic v2 project inside `be/` using `uv`
- [x] Define SQLite database schema covering:
  - **Auth & RBAC:** `users` (role, `assigned_country`, `assigned_store_id`, theme preference), `sessions` / tokens
  - **Retail Master Data:** `countries`, `stores` (sq.ft, region, format), `warehouses`, `skus`
  - **6-Month Time-Series Telemetry:** `daily_store_metrics` (180 days × all stores: revenue, online attribution, orders, footfall, dwell time, conversion, queue SLA, returns), `hourly_footfall_metrics`, `ecommerce_daily_funnel`, `ecommerce_cohorts`, `sensor_health_snapshots`, `warehouse_sku_inventory`, `operational_events`, `ai_insights`
  - **Config-Driven Templates:** `role_global_configs` (`IGlobalElements` per role) and `page_templates` (`IPage` layouts per role & page)
- [x] Implement deterministic 6-month synthetic data generator & SQLite seed CLI (`be/seed.py`)
- [x] Implement Auth endpoints (`POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`, `GET /api/v1/auth/demo-users`)
- [x] Implement Config & Batched Data endpoints with strict RBAC scoping & timeline filtering:
  - `GET /api/v1/global-elements` (role-specific nav, footer, user, available drill-down scope options)
  - `GET /api/v1/pages/{page_id}` (role-specific `IPage` template JSON)
  - `POST /api/v1/retail/executive`, `/api/v1/retail/stores`, `/api/v1/retail/ecommerce`, `/api/v1/retail/warehouse` (accepting `{ dateRange, countryCode?, storeId?, components[] }` and enforcing user's RBAC scope on the server)

### 4.3 Frontend Live API Integration, Sign-In, Timeline & Scope Drill-Down (`fe/`)
- [x] Remove static mock JSON data from `fe/public/mock-api/` and wire `fe/` API client to FastAPI (`VITE_API_BASE_URL` / Vite dev proxy)
- [x] Build **Sign-In Page** (`SignInPage.tsx` + Storybook stories) with test user quick-login cards across all roles (`CEO`, `Country Manager`, `Store Manager`) + Sign Out in `AppHeader`
- [x] Build **Global Filter & Scope Drill-Down Bar** (`GlobalFilterBar.tsx` + Storybook stories):
  - Timeline selector (`7D`, `30D`, `90D`, `6M`) on applicable pages
  - Role-gated Scope / Drill-Down selector:
    - `store_manager`: locked badge to own store
    - `country_manager`: Country aggregate ↔ drill down into any store in their country
    - `executive`: Global aggregate ↔ drill down by Country ↔ drill down into Store
- [x] Trigger batched data re-fetch (with `AbortController` cancellation) whenever timeline or drill-down scope changes

### 4.4 Backend Unit Tests, Frontend Tests & Demo Guide (`docs/demo.md`)
- [x] Add `pytest` suite in `be/tests/` covering auth/RBAC isolation, 6-month aggregations, timeline filters, drill-down scoping, and batched endpoints (`>= 80%` backend coverage)
- [x] Update frontend Vitest unit tests (`npm run test:coverage`) and Storybook tests (`npx storybook tools test run --changed`)
- [x] Write `docs/demo.md` with a step-by-step client walkthrough script covering all roles, drill-downs, timeline filters, and config-driven architecture
- [x] **Pause for user review before Phase 5 (AI Agent Assistant)**

---

## Phase 5: Agentic AI Assistant (LangGraph + LangChain + OpenRouter + LangSmith)

### 5.1 Agentic Architecture & Planning (`docs/agentic-architecture.md`)
- [x] Research industry Smart Retail AI assistant patterns (Supervisor–Specialist, Grounding Verifier, RBAC tool isolation)
- [x] Write `docs/agentic-architecture.md` covering multi-agent topology, 13 `@tool` definitions, RBAC enforcement, page-aware context injection, guardrails, and LangSmith observability

### 5.2 Backend Agent Foundation, Tools & Safety (`be/app/agent/`)
- [x] Add `langgraph`, `langchain-core`, `langchain-openai`, `langsmith`, and `langgraph-checkpoint-sqlite` to `be/pyproject.toml` via `uv`
- [x] Configure environment settings (`OPENROUTER_API_KEY`, `OPENROUTER_MODEL`, `LANGSMITH_TRACING`, `LANGSMITH_API_KEY`, `LANGSMITH_PROJECT`) and `.env.example`
- [x] Implement `be/app/agent/tools.py` with all 14 strictly-typed `@tool`s (13 read-only + 1 HITL `draft_inter_hub_transfer`) reading `AuthContext` from `RunnableConfig` and enforcing `resolve_effective_scope()`
- [x] Implement local documentation index (`search_app_documentation`) over `docs/case-study.md`, `docs/architecture.md`, `docs/demo.md`, and active `IPage` schemas
- [x] Implement `be/app/agent/guardrails.py` (input injection/off-topic filter, numeric/entity grounding verifier against `raw_tool_evidence`, PII/secret output filter, and `agent_audit_logs` ORM persistence)

### 5.3 LangGraph Multi-Agent Workflow & Streaming API (`be/app/agent/` & `be/app/routers/agent.py`)
- [x] Implement `AgentState` (`messages`, `auth_context`, `ui_context`, `raw_tool_evidence`, `next_agent`, `grounding_status`, `citations`)
- [x] Build LangGraph `StateGraph` (`input_guardrail` → `supervisor` → [`revenue_analyst`, `ops_analyst`, `app_guide`] → `verifier` → `END`) with SQLite thread & message persistence keyed by `user_id`
- [x] Implement UI context prefix injection at the start of each user turn without resetting chat history across page transitions
- [x] Implement `POST /api/v1/agent/chat`, `POST /api/v1/agent/chat/stream` (SSE streaming), `GET /api/v1/agent/history/{thread_id}`, and `POST /api/v1/agent/hitl/{proposal_id}/resolve`

### 5.4 Frontend AI Assistant Drawer & Context Sync (`fe/`)
- [x] Build `AiAssistantDrawer` + HITL approval card + suggested prompt chips (dynamically tailored to active role & page) inside `fe/src/components/agent/`
- [x] Create Storybook stories for `AiAssistantDrawer` (empty/suggestions, streaming tool progress, grounded citations + HITL approval)
- [x] Mount `AiAssistantDrawer` persistently in `fe/src/App.tsx` (preserving chat history across page navigation, timeline changes, and scope drill-downs, while passing current `uiContext` on every message; reset on `signOut`; plus static offline showcase mode)

### 5.5 Verification, Evaluation & Documentation
- [x] Write `be/tests/test_agent.py` using deterministic mocked/fake tool-calling LLM covering: RBAC isolation (`store_manager` vs `country_manager` vs `executive`), multi-domain routing, page-context injection across page switches, HITL inventory execution, honest abstention, and grounding verification (`>= 80%` backend coverage)
- [x] Add frontend unit tests (`AiAssistantDrawer.test.tsx`, `agentClient.test.ts`, `App.test.tsx`) and Storybook story tests (`>= 80%` frontend coverage)
- [x] Update `docs/demo.md` and `README.md` with AI Assistant demo prompts & OpenRouter/LangSmith setup instructions
- [x] **Pause for user review**

---

## Phase 6: Interactive 3D Store Globe (`StoreGlobe`)

### 6.1 Library Selection & Offline Vector Architecture
- [ ] Use **`globe.gl` + `three` + `world-atlas` (`countries-110m.json`) + `topojson-client`** inside a dedicated React 19 `useRef`/`useEffect` component (`fe/src/components/globe/StoreGlobeCard.tsx`) wrapped in `<BaseCard>`
  - **100% self-sufficient & offline:** Zero API keys, zero external tile/image CDN calls; vector continents (`hexPolygonsData` / `polygonsData`) bundled locally via `world-atlas`
  - **Full Google Earth-style interaction:** Mouse drag to rotate/orbit, scroll wheel + `+`/`-`/Reset buttons to zoom in/out, smooth `pointOfView()` camera fly-to animation when selecting a store
  - **Day / Night theme sync:** Automatically adapts globe surface, atmosphere halo, continent polygons, and arc/pin colors to `data-theme="light"` vs `data-theme="dark"`
  - **Lazy-loaded chunk (`React.lazy` + `Suspense`):** Code-split Three.js/Globe bundle so initial page load stays fast, with a clean WebGL-unavailable fallback in headless/non-WebGL environments

### 6.2 Store Coordinates & Batched Top-3 Metrics (`be/` & `synthetic-data/`)
- [ ] Add `latitude` and `longitude` columns to `Store` ORM (`be/app/models.py`) and populate real-world coordinates for all 16 stores across US, UK, DE, and JP in `be/app/seed.py` and `synthetic-data/`
- [ ] Add `GET /api/v1/retail/globe-stores?date_range=...` (RBAC-filtered to only the stores the current user can access) returning each accessible store's `id`, `name`, `city`, `countryCode`, `format`, `lat`, `lng`, and its **top 3 metrics** (e.g., `Revenue`, `Orders`, `Footfall` / `Conversion`)
- [ ] Include matching static-demo payload in `synthetic-data/api-responses.json` so GitHub Pages showcase mode works identically offline

### 6.3 Landing Page Integration, Hover Tooltip & Scope Drill-Down (`fe/`)
- [ ] Mount the 3D Globe hero card at the top center of the landing page (`executive-overview` for `executive` / `country_manager`, and `store-overview` / landing view for `store_manager` showing their permitted store)
- [ ] **Hover interaction:** Hovering any store marker displays a rich themed tooltip with the store name, city/format badge, and its **top 3 live metrics** (`tabular-nums`)
- [ ] **Click-to-select:** Clicking any store marker (other than the currently selected store) auto-selects its `countryCode` + `storeId` in `GlobalFilterBar` and triggers the dashboard data reload; clicking the active store or "Reset View" returns to the user's default scope

### 6.4 Verification & Storybook Coverage
- [ ] Add Storybook stories (`StoreGlobeCard.stories.tsx`) covering Light/Dark theme, Global (16 stores), Country-scoped (4 stores), Store-selected highlight, and WebGL-fallback states
- [ ] Add backend tests (`be/tests/test_api.py`) for `GET /api/v1/retail/globe-stores` RBAC scoping & timeline scaling, and frontend unit tests (`StoreGlobeCard.test.tsx`)
- [ ] **Pause for user review before implementation**
