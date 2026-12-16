# SmartDash — Synthetic Data Creation & Ingestion Guidelines

> **Audience:** Engineers and AI agents generating new synthetic datasets for SmartDash (both for the FastAPI + SQLite backend and the static GitHub Pages showcase).
> **Why this matters:** SmartDash powers multi-role executive/store analytics, a 3D Globe, and a strictly grounded LangGraph AI Assistant (**Ana**). Broken foreign keys, flat/unrealistic distributions, or inconsistent funnel math will immediately surface in charts, RBAC filters, and AI grounding checks.

---

## 1. Pre-Generation Intake Questionnaire (Ask First)

Before generating any synthetic dataset, an agent **must** confirm the target parameters with the user (offering sensible defaults if the user wants a quick preset):

1. **Time Horizon & Anchor Date:**
   - How many days of daily telemetry? *(Default: `180` days; note that `6M` prior-period comparisons require `>= 360` days if non-zero prior-period deltas are desired for 6-month views.)*
   - What is the anchor `end_date` (`YYYY-MM-DD`)? *(Default: `2026-12-13`)*
2. **Geographic Scale:**
   - Which countries (`code`, `name`, `currency`, `region`)? *(Default: 4 countries — `US`, `UK`, `DE`, `JP`)*
   - How many stores per country, and what format mix (`Flagship`, `Regional`, `Boutique`)? *(Default: 4 stores/country = 16 stores)*
   - Should warehouses be 1-per-country or multi-hub per country? *(Default: 1 hub/country = 4 hubs)*
3. **Catalog & Users (RBAC):**
   - How many SKUs and product categories? *(Default: 5 SKUs across Outerwear, Footwear, Accessories, Knitwear)*
   - Which demo user personas (`executive`, `country_manager`, `store_manager`) should be created or preserved? *(Default password hash for demo login: `"demo"`)*
4. **Operational Scenarios & Anomalies to Inject:**
   - Should any store/hub exhibit realistic anomalies for AI Assistant & Insight demos? *(e.g., Berlin Mitte queue SLA dip + RFID packet loss; Rotterdam winter SKU stockout risk; weekend flagship footfall surge)*
5. **Target Runtime:**
   - Backend SQLite ingestion only (`ingest/` → `be/smartdash.db`), or also export static showcase JSONs (`synthetic-data/api-responses.json` + `fe/public/mock-api/`)?

---

## 2. File Formats & `ingest/` Directory Layout

Use **JSON** (for structured relational entities, small/medium telemetry, and configs), **JSONL** (optional for large `daily_store_metrics` > 50,000 rows to stream line-by-line), and **Markdown** (for human-readable scenario notes).

```text
ingest/
└── <dataset-slug>/                 # e.g., ingest/holiday-2026-global/
    ├── manifest.json               # Metadata: version, seed, dateRange, rowCounts, scenarios
    ├── entities.json               # countries, stores, warehouses, skus, warehouse_sku_inventory, users
    ├── telemetry.json              # daily_store_metrics (or daily_store_metrics.jsonl),
    │                               # hourly_footfall_metrics, ecommerce_daily_funnel,
    │                               # sensor_health_snapshots, operational_events, ai_insights
    └── scenario-notes.md           # Human-readable description of injected trends & anomalies
```

### Why this format?
- **JSON / JSONL** maps 1:1 to SQLAlchemy models in `be/app/models.py` and Pydantic validation schemas, supports UTF-8 cleanly, and can be streamed without Excel/CSV type ambiguity.
- **Markdown (`scenario-notes.md`)** documents what stories/anomalies exist in the dataset so QA and demo presenters know what to ask Ana.

---

## 3. Exact Schema, Data Types, Relations & Constraints

All entities must match `be/app/models.py`. Load entities in **topological dependency order** to satisfy foreign keys.

### Tier 1 — Reference Entities (No Foreign Keys)

#### `countries`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `code` | `string(8)` | **PK**, ISO-like uppercase code (`"US"`, `"UK"`, `"DE"`, `"JP"`) |
| `name` | `string(64)` | Non-null display name (`"United States"`) |
| `currency` | `string(8)` | Default `"USD"` |
| `region` | `string(32)` | `"North America"`, `"Europe"`, `"APAC"`, etc. |

#### `skus`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `sku` | `string(32)` | **PK**, uppercase code (e.g., `"AET-402"`) |
| `name` | `string(120)` | Non-null product name |
| `category` | `string(64)` | `"Outerwear"`, `"Footwear"`, `"Accessories"`, `"Knitwear"`, etc. |

### Tier 2 — Location & User Entities (FK → `countries`, `stores`)

#### `stores`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `string(48)` | **PK**, slug format `<cc>-<city>-<slug>` (e.g., `"us-nyc-soho"`) |
| `country_code` | `string(8)` | **FK → `countries.code`** |
| `name` | `string(96)` | Non-null store name |
| `city` | `string(64)` | Non-null city name |
| `format` | `string(32)` | Enum: `"Flagship"` \| `"Regional"` \| `"Boutique"` |
| `sqft` | `int` | Positive integer (`5000–20000`) |
| `latitude` | `float` | Real-world city latitude (`-90.0` to `90.0`) for 3D Globe |
| `longitude` | `float` | Real-world city longitude (`-180.0` to `180.0`) for 3D Globe |

#### `warehouses`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `string(48)` | **PK**, slug format `wh-<cc>-<hub>` (e.g., `"wh-us-newark"`) |
| `country_code` | `string(8)` | **FK → `countries.code`** |
| `name` | `string(96)` | Hub name (`"Newark Hub"`) |
| `same_day_sla_pct` | `float` | `0.0–100.0` (typically `92.0–99.5`) |
| `same_day_k` | `int` | Thousands of parcels (`>= 0`) |
| `next_day_k` | `int` | Thousands of parcels (`>= 0`) |
| `standard_k` | `int` | Thousands of parcels (`>= 0`) |

#### `users`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `string(48)` | **PK** (`"usr-ceo"`) |
| `email` | `string(120)` | Unique, valid email |
| `name` | `string(96)` | Full name |
| `title` | `string(96)` | Display role title |
| `role` | `string(32)` | Enum: `"executive"` \| `"country_manager"` \| `"store_manager"` |
| `assigned_country` | `string(8) \| null` | **FK → `countries.code`**. `null` for `executive`; required for `country_manager` & `store_manager` |
| `assigned_store_id` | `string(48) \| null` | **FK → `stores.id`**. Required for `store_manager`; `null` otherwise |
| `preferences` | `object` | `{ "theme": "light" \| "dark" }` |

> **RBAC Constraint:** If `role == "store_manager"`, `assigned_store_id` must belong to `assigned_country`.

### Tier 3 — Inventory & Telemetry (FK → `stores`, `warehouses`, `skus`, `countries`)

#### `warehouse_sku_inventory`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `warehouse_id` | `string(48)` | **FK → `warehouses.id`** |
| `sku` | `string(32)` | **FK → `skus.sku`** |
| `on_hand` | `int` | `>= 0` |
| `days_cover` | `float` | `>= 0.0` |
| `risk_status` | `string(24)` | Enum: `"Critical"` (`< 3.0` days) \| `"Low"` (`3.0–7.0` days) \| `"Healthy"` (`> 7.0` days) |

#### `daily_store_metrics`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `store_id` | `string(48)` | **FK → `stores.id`** |
| `metric_date` | `date` (`YYYY-MM-DD`) | Contiguous daily series per store (no missing days in window) |
| `store_revenue` | `float` | `> 0.0`, 2 decimals |
| `online_revenue` | `float` | `>= 0.0`, 2 decimals |
| `orders` | `int` | `>= 1` |
| `footfall` | `int` | `>= 0` |
| `conversion_rate` | `float` | Percentage `0.0–100.0` (realistic retail: `15.0–40.0`) |
| `avg_dwell_min` | `float` | Minutes (`10.0–30.0`) |
| `queue_sla_pct` | `float` | Percentage `0.0–100.0` (realistic: `85.0–99.5`) |
| `return_rate_pct` | `float` | Percentage `0.0–100.0` (realistic: `2.0–8.0`) |

#### `hourly_footfall_metrics`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `store_id` | `string(48)` | **FK → `stores.id`** |
| `weekday` | `string(12)` | Complete 7-day set: `"Mon"`, `"Tue"`, `"Wed"`, `"Thu"`, `"Fri"`, `"Sat"`, `"Sun"` |
| `hour_slot` | `string(12)` | Complete 6-slot set: `"10am"`, `"12pm"`, `"2pm"`, `"4pm"`, `"6pm"`, `"8pm"` |
| `avg_visitors` | `int` | `>= 0` (42 rows per store) |

#### `ecommerce_daily_funnel`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `country_code` | `string(8)` | **FK → `countries.code`** |
| `metric_date` | `date` (`YYYY-MM-DD`) | Same date range as `daily_store_metrics` |
| `sessions` | `int` | Strictly `>= product_views` |
| `product_views` | `int` | Strictly `>= add_to_bag` |
| `add_to_bag` | `int` | Strictly `>= checkout_started` |
| `checkout_started` | `int` | Strictly `>= completed_orders` |
| `completed_orders` | `int` | `>= 0` |

#### `sensor_health_snapshots`
| Field | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `store_id` | `string(48)` | **FK → `stores.id`** |
| `service_name` | `string(96)` | e.g., `"Edge Vision Footfall Cameras"`, `"In-Store POS Terminals"`, `"Smart Shelf RFID Readers"`, `"Zone Dwell BLE Beacons"` |
| `region_label` | `string(64)` | Store city or region |
| `status` | `string(24)` | Enum: `"operational"` \| `"degraded"` \| `"outage"` |
| `uptime_percent` | `float` | `0.0–100.0` (`>= 99.5` for `operational`, `< 99.0` for `degraded`) |
| `latency_ms` | `int` | `>= 1` (`< 100` for `operational`, `> 200` for `degraded`) |

#### `operational_events` & `ai_insights`
- **`operational_events`:** `tone` ∈ `{"info", "positive", "warning", "negative"}`; `country_code` / `store_id` nullable for global events.
- **`ai_insights`:** `scope_role` ∈ `{"executive", "country_manager", "store_manager"}`; `page_slug` ∈ `{"executive-overview", "store-overview", "store-intelligence", "ecommerce-funnel", "warehouse-inventory"}`; `severity` ∈ `{"info", "positive", "warning", "negative"}`.

---

## 4. Realism & Domain Coherence Rules (Avoid "Fake-Looking" Data)

1. **Use a deterministic PRNG seed** (e.g., `random.Random(42)`) recorded in `manifest.json` so datasets are reproducible.
2. **Store Format Scaling:**
   - `Flagship`: `12,000–18,500 sqft`, high baseline revenue & footfall.
   - `Regional`: `8,000–11,500 sqft`, medium baseline (`~55–70%` of Flagship).
   - `Boutique`: `5,000–7,500 sqft`, compact baseline (`~38–50%` of Flagship).
3. **Calendar Seasonality & Trend:**
   - Apply weekend uplift (`Fri/Sat` `~1.22x–1.28x`, `Sun` `~1.06x–1.12x`, `Mon–Thu` `~0.92x–0.96x`).
   - Apply a gentle macro trend over the window plus daily jitter (`0.92–1.09`) so line charts look organic rather than flat or sawtooth.
4. **Cross-Metric Mathematical Coherence:**
   - Compute `orders ≈ round((store_revenue + online_revenue) / target_aov)` where `target_aov` is `$78–$96` so **Blended AOV** stays realistic.
   - Ensure `online_revenue` is `~50%–70%` of `store_revenue` (unless a store is intentionally digital-heavy or store-heavy).
   - Enforce **strict funnel monotonicity**: `sessions >= product_views >= add_to_bag >= checkout_started >= completed_orders`.
5. **Story-Driven Anomalies (for AI & Insight Testing):**
   - Include at least 1 underperforming store (e.g., lower `queue_sla_pct` + `degraded` RFID sensor) and 1 inventory imbalance (a SKU `Critical` in Hub A and `Healthy` surplus in Hub B) so HITL replenishment proposals and Ana diagnostics work end-to-end.
6. **Accurate Geocoding:**
   - Every store's `latitude`/`longitude` must correspond to its real `city` so 3D Globe markers align with continents.

---

## 5. Planned Ingestion Workflow (`ingest/` → App)

To load a newly generated `ingest/<dataset-slug>/` dataset into SmartDash without breaking existing app configs or tests:

### Step 1: Validate Before Loading
Build/run a Pydantic-backed CLI validator (`be/app/ingest.py`):
```sh
cd be && uv run python -m app.ingest --source ../ingest/<dataset-slug> --validate-only
```
The validator checks:
- JSON/JSONL schema conformance and enum values.
- Referential integrity (every `store_id`, `country_code`, `warehouse_id`, `sku` resolves).
- Contiguous date windows, funnel monotonicity, `days_cover` vs `risk_status` consistency, and valid `lat`/`lng` bounds.

### Step 2: Atomic Load into SQLite
```sh
cd be && uv run python -m app.ingest --source ../ingest/<dataset-slug> --mode replace
```
- `--mode replace`: Inside a single SQLAlchemy transaction, clears telemetry & entity tables (`DailyStoreMetric`, `HourlyFootfallMetric`, `EcommerceDailyFunnel`, `SensorHealthSnapshot`, `OperationalEvent`, `AiInsight`, `WarehouseSkuInventory`, `TransferProposal`, `Store`, `Warehouse`, `Sku`, `Country`, `User`), preserves `RoleGlobalConfig` and `PageTemplate` (or refreshes them via `_sync_configs_and_templates`), and bulk-inserts the validated dataset.
- `--mode append`: Appends new `metric_date` ranges for existing stores (rejecting duplicate `(store_id, metric_date)` pairs).

### Step 3: Optional Static Showcase Export (GitHub Pages)
```sh
cd be && uv run python -m app.ingest --source ../ingest/<dataset-slug> --export-static ../synthetic-data/api-responses.json
cd fe && npm run sync:mock-api
```
This keeps the offline GitHub Pages showcase (`VITE_STATIC_DEMO=true`) synchronized with the new synthetic dataset, including `/api/v1/retail/globe-stores`.

### Step 4: Post-Ingest Verification
1. Start the backend (`uv run uvicorn app.main:app --reload`) and verify `GET /api/v1/retail/globe-stores?dateRange=30D` returns the expected store count and coordinates.
2. Run `cd be && uv run pytest -q` to confirm RBAC, analytics, and agent grounding tests remain green.
