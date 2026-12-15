# SmartDash

**A config-driven, JSON-backed multipage analytics platform** — compose responsive executive, operational, and telemetry dashboards from 17+ typed card templates, viewport-aware layouts, and batched API endpoints.

[![Full-Stack Live](https://img.shields.io/badge/Live%20Full--Stack-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://barick-smartdash.onrender.com/)
[![Live App](https://img.shields.io/badge/Static%20Demo-GitHub%20Pages-2563eb?style=for-the-badge&logo=github)](https://codotronix.github.io/smartdash/)
[![Storybook](https://img.shields.io/badge/Storybook-11-FF4785?style=for-the-badge&logo=storybook&logoColor=white)](https://codotronix.github.io/smartdash/storybook/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/codotronix/smartdash/deploy-storybook.yml?branch=main&style=for-the-badge&label=Deploy)](https://github.com/codotronix/smartdash/actions/workflows/deploy-storybook.yml)
[![FE Coverage](https://img.shields.io/badge/FE%20Coverage-84.4%25-10b981?style=for-the-badge&logo=vitest&logoColor=white)](#quick-start)
[![BE Coverage](https://img.shields.io/badge/BE%20Coverage-91.8%25-10b981?style=for-the-badge&logo=pytest&logoColor=white)](#quick-start)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python%203.12-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![LangGraph](https://img.shields.io/badge/LangGraph-Multi--Agent-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)](docs/agentic-architecture.md)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

---

## Live Showcase

- **Full-Stack App (FastAPI + SQLite + RBAC + 6-Month Telemetry):** [https://barick-smartdash.onrender.com/](https://barick-smartdash.onrender.com/)
  _(Sign in with any quick-launch persona — Global CEO, Country Director, or Store Manager — or explore API docs at `/docs`)_
- **Static Frontend Showcase (GitHub Pages):** [https://codotronix.github.io/smartdash/](https://codotronix.github.io/smartdash/)
- **Interactive Card & Page Storybook:** [https://codotronix.github.io/smartdash/storybook/](https://codotronix.github.io/smartdash/storybook/)

---

## Why SmartDash?

Most dashboards hardcode pages, routes, and data fetches. SmartDash separates **presentation templates** from **page composition** and **data binding**:

- **100% JSON Config-Driven:** Global navigation, footer, user theme preferences, page rows, viewport breakpoints, and card fields are all defined via typed JSON contracts (`IGlobalElements` → `IPage` → `IPageLayout` → `IPageRow` → `IComponent`).
- **Batched API Orchestration:** Instead of firing _N_ requests for _N_ cards, `PageRenderer` groups all components on a page by unique `api` URL and issues **one batched request per endpoint**, injecting resolved values back into each card.
- **Memory-Safe Navigation (`AbortController`):** Switching pages mid-flight immediately cancels pending structure and component requests, paints skeleton loaders for the incoming page, and prevents stale state updates.
- **Viewport-Adaptive Compositions:** Every `IPage` maps breakpoint ranges (`:400`, `400:900`, `900:1200`, `1200:`) to dedicated `IPageLayout`s and `flexWidthRatio` CSS Grids (`1:2:1`, `3:2`) without duplicating component configs.
- **Precision Telemetry UI:** Built with semantic Light & Dark theme tokens, `tabular-nums` alignment, collapsible card shells, inline CSS `styles` overrides, and WCAG-tested Storybook stories.

---

## Architecture at a Glance

```text
1. GET /global-elements ──▶ IGlobalElements (header, nested nav, footer, user & theme)
                                 │
                                 ▼ resolves `start` NavItemId (or URL hash `#/<pageId>`)
2. GET /pages/:pageId   ──▶ IPage (responsive compositions, rows, component skeletons)
                                 │
                                 ▼ groups components by unique `component.api` URL
3. POST /api/... (batched) ─▶ BatchedComponentResponse ──▶ hydrates `component.values`
```

Read the deep dive in **[docs/architecture.md](docs/architecture.md)** and design standards in **[docs/visual-guide.md](docs/visual-guide.md)**.

---

## 17 Analytics Card Templates

Every card template derives from `IBaseCard` + `ICardField[]` ([`fe/src/types/card.ts`](fe/src/types/card.ts)) with built-in loading skeletons, empty states, error states, and collapsible headers:

| Category                       | Templates                                                                         |
| :----------------------------- | :-------------------------------------------------------------------------------- |
| **KPI & Metrics**              | `KpiMetricCard` · `MultiMetricCard` · `ComparisonMetricCard` · `ProgressGoalCard` |
| **Trends & Time-Series**       | `LineAreaChartCard` · `BarChartCard` · `SparklineListCard`                        |
| **Distribution & Composition** | `DonutPieChartCard` · `RadialGaugeCard` · `RankedBreakdownCard`                   |
| **Conversion & Correlation**   | `FunnelCard` · `HeatmapMatrixCard` · `ScatterBubbleCard`                          |
| **Tabular, Activity & Health** | `DataTableCard` · `ActivityFeedCard` · `SystemHealthCard` · `InsightCalloutCard`  |

---

## Reference Case Study: Aether Retail Group

To demonstrate all 17 templates in a realistic enterprise scenario, SmartDash ships with synthetic telemetry for **Aether Retail Group** (48 global stores, mobile/web e-commerce, 6 fulfillment hubs, edge cameras, POS, RFID, and WMS):

1. **Executive Omnichannel Overview** — Global sales pulse, 7-day store vs. online split, channel donut, Q4 quota, flagship sparklines, AI staffing insight.
2. **In-Store Sensor & Footfall Intelligence** — Edge camera footfall, checkout queue SLA gauge, hourly traffic heatmap, footfall-vs-revenue bubble correlation, IoT fleet health.
3. **E-Commerce & Conversion Funnel** — 5-step shopper funnel, traffic acquisition breakdown, platform conversion bars, monthly buyer cohort retention.
4. **Warehouse & Inventory Operations** — Same-day dispatch SLA, AI stockout alert, hub parcel volume, WMS activity feed, sortable critical SKU table.

See **[docs/case-study.md](docs/case-study.md)** and [`synthetic-data/`](synthetic-data/).

---

## Quick Start

### 1. Backend (`be/` — Python + FastAPI + SQLite)

```sh
cd be
uv sync
uv run python -m app.seed
uv run uvicorn app.main:app --reload --port 8000
```

- Run backend tests & coverage: `cd be && uv run pytest --cov=app --cov-report=term-missing`

### 2. Frontend (`fe/` — Vite + React + Storybook)

```sh
cd fe
npm install
```

| Command                                  | Description                                                                        |
| :--------------------------------------- | :--------------------------------------------------------------------------------- |
| `npm run dev`                            | Run the standalone JSON-driven SmartDash app locally                               |
| `npm run storybook`                      | Launch Storybook (`http://localhost:6006`) to explore all 17 cards & 4 demo pages  |
| `npm run build`                          | Type-check (`tsc -b`) and build the Vite production bundle                         |
| `npm run build-storybook`                | Build static Storybook into `fe/storybook-static`                                  |
| `npx storybook tools test run --changed` | Run Storybook component & accessibility tests in headless Chromium                 |
| `npm run test`                           | Run frontend unit tests in headless Chromium via Vitest                            |
| `npm run test:coverage`                  | Run unit tests with V8 coverage report (`>= 80%` threshold)                        |
| `npm run deploy:gh-pages`                | Build both App + Storybook (`dist/` + `dist/storybook/`) and publish to `gh-pages` |

---

## Documentation & Roadmap

- **[docs/architecture.md](docs/architecture.md)** — Config-driven contracts, SQLite ERD, RBAC scoping, batched APIs, `AbortController` lifecycle
- **[docs/agentic-architecture.md](docs/agentic-architecture.md)** — LangGraph Supervisor–Specialist AI architecture, 14 RBAC `@tool`s, HITL approvals, guardrails & LangSmith tracing
- **[docs/visual-guide.md](docs/visual-guide.md)** — Design tokens, Light/Dark themes, typography, accessibility, Storybook rules
- **[docs/case-study.md](docs/case-study.md)** — Aether Retail Group 6-month global dataset, 16 stores, 4 countries & RBAC roles
- **[docs/demo.md](docs/demo.md)** — Step-by-step 10-minute client walkthrough script across CEO, Country Director, Store Manager & AI Assistant
- **[docs/execution-plan.md](docs/execution-plan.md)** — Detailed phased checklist:
  - [x] **Phase 1:** Vite + React + TypeScript + Storybook + 17 Card Templates
  - [x] **Phase 2:** Page Architecture (`IPage`, `IPageLayout`, `IPageRow`, `IComponent`), Synthetic Data & 4 Retail Pages
  - [x] **Phase 3:** Global Chrome (`IGlobalElements`), 3-Step Config Boot, `AbortController` Cancellation & Standalone App
  - [x] **Phase 4:** Python + FastAPI Backend (`be/`), SQLite 6-Month Telemetry, RBAC Roles, Sign-In, Drill-Downs & Timeline Filters
  - [x] **Phase 5:** Agentic AI Assistant (LangGraph + OpenRouter + LangSmith + HITL + RBAC Guardrails)
