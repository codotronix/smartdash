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
- [ ] **Pause for user review before Phase 2**

---

## Phase 2: Multipage Dashboard Layout & Navigation *(Planned — to be detailed after Phase 1 review)*
- [ ] Define multipage information architecture (sidebar/top navigation, route structure)
- [ ] Build responsive grid/bento layout system for composing cards onto pages
- [ ] Assemble sample dashboard pages (e.g., Executive Overview, Product & Funnel, Infrastructure & Health, Revenue)
- [ ] **Pause for user review before Phase 3**

---

## Phase 3: Dynamic Data & Interactivity *(Planned — to be detailed after Phase 2 review)*
- [ ] Global filter bar (date range, environment/segment filters)
- [ ] Card configuration / JSON-driven page rendering from `IBaseCard` schemas
- [ ] API / data-fetching layer and state management
- [ ] **Pause for user review**
