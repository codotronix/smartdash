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

## 5. Repository Layout

```text
smartdash/
├── docs/
│   ├── architecture.md          # This document
│   ├── case-study.md            # Aether Retail Group domain & metric mapping
│   └── visual-guide.md          # Design tokens, card anatomy & UI rules
├── synthetic-data/              # Phase 2/3 mock API JSONs (future FastAPI seed data)
│   ├── global-elements.json
│   ├── api-responses.json
│   └── pages/*.json
├── fe/                          # Vite + React + TypeScript + Storybook + Tailwind CSS
│   ├── src/components/base/     # BaseCard, TrendBadge, MiniSparkline
│   ├── src/components/cards/    # 17 analytics card templates + stories
│   ├── src/components/chrome/   # AppHeader, AppFooter + stories
│   ├── src/components/page/     # CardRenderer, PageRowRenderer, PageRenderer, DashboardShell
│   ├── src/hooks/               # useSmartDashApp (3-step orchestrator + hash sync)
│   ├── src/mocks/               # mockConfigApi.ts & syntheticFetcher.ts
│   ├── src/types/               # card.ts, page.ts, global.ts
│   └── src/utils/               # styles.ts, pageLayout.ts, batchDataResolver.ts
└── .github/workflows/           # Combined App + Storybook GitHub Pages deployment
```
