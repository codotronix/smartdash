# SmartDash Case Study — Omnichannel Smart Retail ("Aether Retail Group")

> **Purpose:** This document defines the business domain, global store footprint, 6-month telemetry model, RBAC roles, and page architecture guiding SmartDash's FastAPI + SQLite backend, Storybook demonstrations, and live client demos.

---

## 1. Global Business Footprint (6-Month Telemetry Window)

**Aether Retail Group** operates **16 physical retail stores across 4 countries**, paired with **4 regional fulfillment hubs** and a high-volume e-commerce web & mobile app, tracked over **180 days (6 months)** of daily & hourly telemetry:

| Country | Code | Stores (4 per Country) | Fulfillment Hub |
| :--- | :--- | :--- | :--- |
| **United States** | `US` | NYC SoHo (Flagship), Chicago Loop, Austin Domain, San Francisco Union | Newark Hub |
| **United Kingdom** | `UK` | London Regent St. (Flagship), Manchester Arndale, Edinburgh George St., Birmingham Bullring | Midlands Hub |
| **Germany** | `DE` | Berlin Mitte (Flagship), Munich Maximilianstr., Hamburg Jungfernstieg, Frankfurt Zeil | Rotterdam EU Hub |
| **Japan** | `JP` | Tokyo Shibuya (Flagship), Osaka Shinsaibashi, Kyoto Kawaramachi, Yokohama Minato | Tokyo Bay Hub |

### Telemetry & Data Streams
1. **Daily Store & Omnichannel Metrics (`180 days × 16 stores = 2,880 daily records`):** Physical store revenue, attributed online revenue, orders, footfall, conversion rate, zone dwell time, queue SLA compliance, and return rate.
2. **In-Store Edge Cameras & IoT Sensors:** Weekday × hour footfall intensity (`16 stores × 7 days × 6 time blocks`), checkout queue SLA, and live edge device health (`Edge Vision Cameras`, `POS Terminals`, `RFID Shelves`, `BLE Beacons`).
3. **E-Commerce App & Web Analytics:** 180-day daily shopper funnel (`Sessions → Product Views → Add to Bag → Checkout → Paid`), attribution channels, platform comparison, and 6-month buyer cohort retention.
4. **Warehouse & Inventory Operations:** Regional hub parcel throughput (`Same-Day`, `Next-Day`, `Standard`), SKU stockout watchlist, operational event feed, and AI replenishment insights.

---

## 2. RBAC Roles & Tailored Page Templates

SmartDash enforces **role-based access and distinct JSON page templates** from the backend:

| Role | Demo Persona(s) | Scope & Drill-Down | Tailored Page Experience |
| :--- | :--- | :--- | :--- |
| `executive` | **Maya Lin** (Global CEO) | **Global → Country → Store** drill-down across all 4 countries & 16 stores | Full 4-page suite (`Executive Overview`, `Store Intelligence`, `E-Commerce Funnel`, `Warehouse & Inventory`), regional comparison charts, and global AI recommendations. |
| `country_manager` | **Elena Rostova** (US Director)<br>**Marcus Weber** (DE Director) | **Country → Store** drill-down locked to their assigned country (`US` or `DE`) | Country comparison cards, store-vs-store leaderboard & scatter plot within their country, and ability to drill into any of their 4 stores. |
| `store_manager` | **Claire Vance** (NYC SoHo)<br>**Kenji Sato** (Tokyo Shibuya) | **Locked to assigned store** (`us-nyc-soho` or `jp-tokyo-shibuya`) | Dedicated **Store Manager** page templates (`My Store Pulse`, `In-Store Sensor & Queue Ops`, `Local Stock & Replenishment`) omitting multi-country comparisons and corporate e-commerce funnels. |

---

## 3. Interactive Timeline & Scope Filtering

Every applicable page exposes a **Global Filter Bar** allowing authorized users to slice the 6-month SQLite telemetry dynamically:
- **Timeline Selector:** `7D` (Last 7 Days), `30D` (Last 30 Days), `90D` (Last 90 Days), `6M` (Last 180 Days).
- **Scope Drill-Down:** Dynamically populated per user role (`Global` → `Country` → `Store`). Changing timeline or scope aborts any in-flight component requests and re-batches all card queries cleanly.
