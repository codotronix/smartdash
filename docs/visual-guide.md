# SmartDash Visual & UI Coherence Guide

> **Audience:** Engineers, designers, and AI agents building or modifying UI in SmartDash. Read this before creating new cards, chrome components, or pages.

---

## 1. Aesthetic Direction: *Precision Telemetry*

SmartDash is a high-density, JSON-driven analytics platform. Its visual language prioritizes **clarity, restraint, and scannability**:
- **Surfaces over shadows:** Use 1px hairline borders (`--sd-border`) and subtle surface shifts (`--sd-bg-canvas` vs. `--sd-bg-card` vs. `--sd-bg-subtle`) instead of heavy drop shadows or decorative gradients.
- **Data first:** Never add ornamental eyebrows, all-caps decorative labels, or unnecessary chrome above metric values.
- **Consistent radii:** Cards use `rounded-xl` (`12px`), inner panels/badges/inputs use `rounded-lg` (`8px`) or `rounded-md` (`6px`).

---

## 2. Design Tokens (`fe/src/index.css`)

**Always use CSS custom properties**—never hardcode hex colors in components so Light and Dark themes (`[data-theme="light"]` / `[data-theme="dark"]`) stay synchronized.

### Surfaces & Borders
| Token | Light | Dark | Usage |
| :--- | :--- | :--- | :--- |
| `--sd-bg-canvas` | `#f6f7f9` | `#0b0e14` | Page background behind cards |
| `--sd-bg-card` | `#ffffff` | `#121721` | `BaseCard`, `AppHeader`, `AppFooter`, tooltips |
| `--sd-bg-subtle` | `#f1f3f6` | `#19202e` | Nested tiles, table headers, progress tracks, skeletons |
| `--sd-bg-hover` | `#f8fafc` | `#1e2738` | Interactive row / menu hover states |
| `--sd-border` | `#e2e5eb` | `#232c3d` | Default 1px card & divider hairlines |
| `--sd-border-strong` | `#cdd2dc` | `#323e54` | Buttons, secondary controls |

### Typography & Text Hierarchy
| Token | Light | Dark | Usage |
| :--- | :--- | :--- | :--- |
| `--sd-text-primary` | `#111827` | `#f3f4f6` | Card titles, hero metrics, primary table cells |
| `--sd-text-secondary` | `#4b5563` | `#9ca3af` | Descriptions, nav links, legend labels |
| `--sd-text-muted` | `#6b7280` | `#6b7280` | Subtitles, axis ticks, timestamps, units |

- **Tabular Numerals:** Every metric, percentage, delta badge, count, and table numeric cell **must** include `tabular-nums` so numbers align vertically and don't jitter when data updates.
- **Heading Hierarchy:** `PageRenderer` renders `<h1>`; `PageRowRenderer` and `BaseCard` render `<h2>` to preserve valid heading order.

### Semantic Status Colors
| Token | Light | Dark | Soft Background |
| :--- | :--- | :--- | :--- |
| `--sd-accent` | `#1d4ed8` | `#3b82f6` | `--sd-accent-soft` |
| `--sd-positive` | `#047857` | `#34d399` | `--sd-positive-soft` |
| `--sd-negative` | `#b91c1c` | `#f87171` | `--sd-negative-soft` |
| `--sd-warning` | `#92400e` | `#fbbf24` | `--sd-warning-soft` |
| `--sd-info` | `#0369a1` | `#38bdf8` | `--sd-info-soft` |

### Categorical Chart Palette (`CHART_COLORS` in `fe/src/utils/styles.ts`)
Use `--sd-chart-1` through `--sd-chart-6` in order for multi-series charts, donuts, scatter groups, and ranked bars.

---

## 3. Card Anatomy & Shared Primitives

Every card template **must** wrap its content in `<BaseCard {...props}>` (`fe/src/components/base/BaseCard.tsx`), which provides:
- Consistent padding (`px-4 pt-4 pb-3 sm:px-5 sm:pt-5`), header title/subtitle/badge, and collapsible chevron (`isCollapsible`).
- Built-in **Loading** (`role="status"` skeleton shimmer), **Empty**, and **Error** (`role="alert"`) states.
- Inline CSS override support via `toReactStyle(styles)` on both the card and individual `ICardField`s.

Reuse existing primitives instead of duplicating markup:
- `TrendBadge` (`fe/src/components/base/TrendBadge.tsx`) for all delta/direction pills.
- `MiniSparkline` (`fe/src/components/base/MiniSparkline.tsx`) for inline SVG sparklines.

---

## 4. Responsiveness & Layout Grid

- **Rows (`IPageRow`):** Use CSS Grid via `parseFlexWidthRatio(flexWidthRatio, count)` (e.g., `'1:2:1'` → `minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)`). Always wrap each child in `min-w-0` so charts and tables shrink cleanly without horizontal page overflow.
- **Viewport Compositions (`IPage.compositions`):** Define explicit layouts for narrow (`:400`), tablet (`400:900`), and desktop (`900:` / `1200:`) viewports so multi-column rows stack cleanly on mobile.

---

## 5. Accessibility & Storybook Standards

- **Contrast:** Maintain WCAG 2 AA (`>= 4.5:1`) for normal text, especially on `--sd-*-soft` badges and heatmap cells.
- **ARIA:** Every `role="progressbar"` must have an `aria-label`; every loading skeleton container must use `role="status"` (never bare `aria-label` on a `div` without a role); every scrollable table/matrix wrapper should remain keyboard-accessible.
- **Storybook (v11 CSF Factories):**
  - Import `preview` from `../../../.storybook/preview` and use `preview.meta({ component })` + `meta.story({ args })`.
  - Leave `title` out so Storybook derives hierarchy from the file path.
  - Export `ErrorState` with `name: 'Error'` instead of exporting a symbol named `Error`.
  - Verify changes with `cd fe && npx tsc --noEmit && npm run build && npm run build-storybook` and `npx storybook tools test run --changed`.
