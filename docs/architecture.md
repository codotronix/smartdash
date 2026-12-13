# SmartDash Architecture

SmartDash is a **fully config-driven, JSON-backed multipage analytics platform**. Every visual element—global navigation, footer links, user theme preferences, page layouts per viewport, card templates, and batched data endpoints—is driven by typed JSON contracts rather than hardcoded routes or page components.

---

## 1. Layered TypeScript Contracts

```text
IGlobalElements (Call 1: /api/v1/global-elements)
 ├── header: IHeader (logoSVG, showSearchbar, nav: INavItem[], start: NavItemId)
 ├── footer: IFooter (links: INavItem[], copyrightInfo)
 └── user:   IUser   (name, avatar, role, preferences.theme)
       │
       ▼  resolves `start` (or URL hash `#/<pageId>`)
IPage (Call 2: /api/v1/pages/<pageId>)
 ├── compositions: Record<ViewportRangeKey, LayoutId>   // ':400', '400:900', '1200:'
 ├── layouts:      Record<LayoutId, IPageLayout>        // { id, rowIds[] }
 ├── rows:         Record<RowId, IPageRow>              // { componentIds[], flexWidthRatio: '1:2:1' }
 └── components:   Record<ComponentId, IComponent>      // extends IBaseCard + templateId + api + values
       │
       ▼  grouped by unique `component.api` URL
IBatchedComponentRequest[] (Call 3: 1 request per unique `api`)
 └── returns BatchedComponentResponse -> injected into `component.values` -> hydrated into `fields`
```

### Core Contract Files
- **Card Contracts (`fe/src/types/card.ts`):** `ICardField<TType, TValue>`, `IBaseCard`, typed field-value interfaces, and 17 specialized card interfaces (`IKpiMetricCard`, `ILineAreaChartCard`, `IFunnelCard`, `IHeatmapMatrixCard`, `IDataTableCard`, etc.).
- **Page Contracts (`fe/src/types/page.ts`):** `CardTemplateId`, `IComponent`, `IPageRow`, `IPageLayout`, `ViewportRangeKey`, `IPage`, `IBatchedComponentRequest`, `BatchedComponentResponse`.
- **Global Chrome Contracts (`fe/src/types/global.ts`):** `INavItem` (`'link' | 'callbackFn' | 'nesting'`), `IHeader`, `IFooter`, `IUser`, `IGlobalElements`.

---

## 2. 3-Step Boot, Navigation & Memory-Leak Prevention

Orchestrated by `useSmartDashApp` (`fe/src/hooks/useSmartDashApp.ts`) and `PageRenderer` (`fe/src/components/page/PageRenderer.tsx`):

1. **Call 1 — Global Config Boot:** Fetches `IGlobalElements`, applies `user.preferences.theme`, and resolves `header.start` recursively across nested `INavItem` trees (or matches the current URL hash `#/<pageId>`).
2. **Call 2 — Page Structure Fetch:** Fetches the target `IPage` JSON.
3. **Call 3 — Skeleton Paint + Batched Component Data:**
   - Immediately upon receiving `IPage`, `PageRenderer` marks all components `isLoading: true` so the user sees the responsive grid with skeleton loaders right away.
   - `buildBatchedRequests(page)` groups all components on the page by their unique `api` URL and sends **one batched request per unique endpoint** (`batchResolvePageData`), merging returned values into each component's `values` map.

### In-Flight Cancellation (`AbortController`)
When a user clicks a new navigation item while Call 2 or Call 3 is still in-flight (or on component unmount):
- `useSmartDashApp` aborts the previous `AbortController` before issuing the new `fetchPageStructure` call.
- `PageRenderer`'s `useEffect` cleanup aborts its `AbortController` for all in-flight `batchResolvePageData` requests.
- `AbortError`s are ignored cleanly, and `signal.aborted` guards prevent stale responses from mutating React state.

---

## 3. JSON-Serializable Callbacks

Backend JSON cannot serialize JavaScript functions. For `INavItem` entries with `type: 'callbackFn'`:
- `value` in JSON is a **callback key string** (e.g. `"loadPage"`).
- `data` carries arbitrary payload (e.g. `{ "pageId": "warehouse-inventory" }`).
- The frontend app passes a `callbacks` handler map to `AppHeader` and `AppFooter`, which invoke `callbacks[item.value]?.(item.id, item.data)`.

---

## 4. Responsive Viewport Engine (`fe/src/utils/pageLayout.ts`)

- `PageRenderer` observes its container width via `ResizeObserver` (or accepts `forcedWidthPx` for Storybook testing).
- `resolveLayoutForWidth(page, widthPx)` parses `[min]:[max]` range keys (`:400`, `400:900`, `900:1200`, `1200:`) and selects the matching `IPageLayout` without duplicating component definitions.
- `PageRowRenderer` converts `flexWidthRatio` (e.g. `'3:2'`) into CSS Grid tracks (`minmax(0, 3fr) minmax(0, 2fr)`).

---

## 5. Backend Architecture & SQLite Database Schema (`be/`)

SmartDash uses **Python 3.14 + FastAPI + SQLite + SQLAlchemy** inside `be/`.

### Why FastAPI REST (Not GraphQL)?
- **Field cherry-picking is already built into our batched REST contract:** `POST /api/v1/retail/*` accepts `{ dateRange, countryCode, storeId, components: [{ componentId, templateId, fieldNames }] }` and returns only requested fields.
- **Polymorphic card payloads:** `ICardField.value` spans numbers, funnels, heatmaps, and tables—which require untyped `JSON` scalars in GraphQL, negating GraphQL's static typing.
- **AI Agent Readiness (Phase 5):** LLM agents perform significantly more reliably with Pydantic-typed analytical `@tool` functions (`get_store_kpis`, `compare_stores`, `get_inventory_risks`) backed by SQL aggregations than generating nested GraphQL queries.

### Database Entity-Relationship Diagram

```mermaid
erDiagram
    countries ||--o{ stores : contains
    countries ||--o{ warehouses : contains
    countries ||--o{ users : scopes
    stores ||--o{ users : scopes
    stores ||--o{ daily_store_metrics : records
    stores ||--o{ hourly_footfall_metrics : records
    stores ||--o{ sensor_health_snapshots : reports
    warehouses ||--o{ warehouse_sku_inventory : stocks
    skus ||--o{ warehouse_sku_inventory : tracked_in
    users ||--o{ user_sessions : authenticates

    countries {
        string code PK
        string name
        string currency
        string region
    }
    stores {
        string id PK
        string country_code FK
        string name
        string city
        string format
        int sqft
    }
    users {
        string id PK
        string email UK
        string name
        string role
        string assigned_country FK
        string assigned_store_id FK
        string password_hash
        json preferences
    }
    daily_store_metrics {
        int id PK
        string store_id FK
        date metric_date
        float store_revenue
        float online_revenue
        int orders
        int footfall
        float conversion_rate
        float avg_dwell_min
        float queue_sla_pct
        float return_rate_pct
    }
    hourly_footfall_metrics {
        int id PK
        string store_id FK
        string weekday
        int hour_24
        int avg_visitors
    }
    warehouses {
        string id PK
        string country_code FK
        string name
        float same_day_sla_pct
    }
    skus {
        string sku PK
        string name
        string category
    }
    warehouse_sku_inventory {
        int id PK
        string warehouse_id FK
        string sku FK
        int on_hand
        float days_cover
        string risk_status
    }
    role_global_configs {
        string role PK
        json config_json
    }
    page_templates {
        string id PK
        string role
        string slug
        json page_json
    }
```

### RBAC Scope Enforcement
Every authenticated request resolves `IUser` from the Bearer token (`user_sessions`):
- **`store_manager`**: Backend clamps `countryCode` and `storeId` to `user.assigned_store_id` regardless of query params. Receives store-tailored `page_templates`.
- **`country_manager`**: Backend clamps `countryCode` to `user.assigned_country`, allowing aggregate country views or drill-down into any `storeId` within that country.
- **`executive`**: Full global scope with drill-down across `Global -> Country -> Store`.

---

## 6. Repository Layout

```text
smartdash/
├── be/                          # Python + FastAPI + SQLite backend
│   ├── app/
│   │   ├── main.py              # FastAPI app, CORS & router wiring
│   │   ├── database.py          # SQLite engine & session dependency
│   │   ├── models.py            # SQLAlchemy ORM tables
│   │   ├── auth.py              # Token auth & RBAC scope clamping
│   │   ├── seed.py              # Deterministic 6-month (180-day) seeder
│   │   ├── services/            # Analytics aggregation & template services
│   │   └── routers/             # auth, config, retail batched endpoints
│   └── tests/                   # pytest suite (>= 80% coverage)
├── docs/
│   ├── architecture.md          # This document
│   ├── case-study.md            # Aether Retail Group domain, roles & 6-month scale
│   ├── demo.md                  # Step-by-step client demo script
│   └── visual-guide.md          # Design tokens, card anatomy & UI rules
├── synthetic-data/              # Static showcase seed JSONs (used by VITE_STATIC_DEMO=true)
├── fe/                          # Vite + React + TypeScript + Storybook + Tailwind CSS
│   ├── src/components/auth/     # SignInPage + demo user quick-login
│   ├── src/components/base/     # BaseCard, TrendBadge, MiniSparkline
│   ├── src/components/cards/    # 17 analytics card templates + stories
│   ├── src/components/chrome/   # AppHeader, AppFooter, GlobalFilterBar
│   ├── src/components/page/     # CardRenderer, PageRowRenderer, PageRenderer
│   ├── src/hooks/               # useSmartDashApp (Auth + 3-step orchestrator)
│   ├── src/services/            # Live FastAPI client + static gh-pages fallback
│   ├── src/types/               # card.ts, page.ts, global.ts
│   └── src/utils/               # styles.ts, pageLayout.ts, batchDataResolver.ts
└── .github/workflows/           # Combined App + Storybook GitHub Pages deployment
```
