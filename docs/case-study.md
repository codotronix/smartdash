# SmartDash Case Study — Omnichannel Smart Retail ("Aether Retail Group")

> **Purpose:** This document defines the business domain, telemetry sources, personas, and page architecture guiding SmartDash's synthetic data, Storybook demonstrations, and upcoming FastAPI backend. While SmartDash is a generic JSON-driven analytics platform (`IPage` → `IPageLayout` → `IPageRow` → `IComponent`), **Aether Retail Group** provides a realistic, high-impact reference implementation.

---

## 1. Business Context

**Aether Retail Group** is a global omnichannel retailer operating:
- **48 physical flagship & regional stores** across North America, Europe, and APAC
- **A high-volume e-commerce web & mobile app** accounting for 38% of total revenue
- **6 regional fulfillment warehouses** supporting same-day ship-from-store and next-day delivery

### Telemetry & Data Streams
1. **In-Store Edge Cameras & Computer Vision:** Footfall counts, zone dwell time, queue length, and shelf occupancy (anonymized edge inference).
2. **POS & Payment Gateways:** Transaction volume, average order value (AOV), payment authorization rates, and return/refund events.
3. **E-Commerce App & Web Analytics:** Session funnels, device breakdown, traffic attribution, and weekly buyer retention cohorts.
4. **Warehouse Management System (WMS) & IoT Scanners:** Order fulfillment SLA, SKU stockout alerts, and automated replenishment logs.

---

## 2. Target Personas & Pages

| Page Slug | Title | Primary Persona | Core Questions Answered |
| :--- | :--- | :--- | :--- |
| `executive-overview` | **Executive Omnichannel Overview** | VP of Retail Operations | Are we hitting quarterly revenue targets? How do physical stores vs. online compare? Which stores need attention? |
| `store-intelligence` | **In-Store Sensor & Footfall Intelligence** | Regional Store Director | When do peak footfall hours occur? Are checkout queues breaching SLA? Are edge cameras and POS terminals healthy? |
| `ecommerce-funnel` | **E-Commerce & Conversion Funnel** | Head of Digital Commerce | Where are mobile/web shoppers dropping off? Which channels and devices drive the highest-converting traffic? |
| `warehouse-inventory` | **Warehouse & Inventory Operations** | Supply Chain Manager | Are fulfillment centers meeting same-day SLAs? Which SKUs face imminent stockout, and what is AI recommending? |

---

## 3. Mapping All 17 Card Templates to Retail Telemetry

| # | Card Template (`templateId`) | Retail Use Case(s) |
| :--- | :--- | :--- |
| 1 | `kpi-metric` | Global Omnichannel Revenue, Store Footfall Total, App Conversion Rate, Avg Queue Wait Time |
| 2 | `multi-metric` | Executive Summary Strip (Gross Sales, Orders, AOV, Return Rate) |
| 3 | `comparison-metric` | Physical Store vs. Online App AOV; This Week vs. Last Week Footfall |
| 4 | `progress-goal` | Q4 Omnichannel Revenue Quota; Same-Day Fulfillment SLA Target |
| 5 | `line-area-chart` | 7-Day Omnichannel Revenue Trend (Store vs. Online); Hourly Checkout Latency |
| 6 | `bar-chart` | Revenue by Region & Channel (Stacked); Marketing Channel ROI (Grouped Horizontal) |
| 7 | `sparkline-list` | Top Performing Flagship Stores with 7-day Sparklines; Top Converting Product Categories |
| 8 | `donut-chart` | Revenue Share by Channel (In-Store POS, iOS/Android App, Web); Traffic by Device |
| 9 | `radial-gauge` | Checkout Queue SLA Compliance; Edge Camera Uptime; Shelf Stock Availability |
| 10 | `ranked-breakdown` | Top Traffic Referrers; Return Reason Breakdown |
| 11 | `funnel` | E-Commerce Checkout Funnel (Browse → Product View → Add to Cart → Checkout → Paid) |
| 12 | `heatmap` | In-Store Footfall Intensity (Weekday × Hour of Day); Weekly App Buyer Cohort Retention |
| 13 | `scatter-chart` | Store Footfall vs. Revenue Correlation (Bubble size = Store Sq. Ft.) |
| 14 | `data-table` | Store-by-Store Performance Leaderboard; Critical SKU Stockout Watchlist |
| 15 | `activity-feed` | Live Store & Warehouse Operational Feed (Restocks, POS Alerts, Staffing Updates) |
| 16 | `system-health` | Edge Camera, Smart Shelf, POS Gateway & WMS Scanner Uptime & Latency |
| 17 | `insight-callout` | AI-Generated Recommendations (e.g., Reallocate Tokyo Flagship staff, Pre-stock Winter SKU #402) |

---

## 4. Batched API Architecture (Phase 2 → Phase 3)

Each `IComponent` declares a `templateId`, default `values`, and an `api` endpoint string (e.g., `/api/v1/retail/executive`).
When an `IPage` loads:
1. The **Page Data Orchestrator** inspects all `components` in the active `IPageLayout`.
2. It groups component requests by unique `api` URL.
3. It issues **one batched request per unique `api` URL** instead of N individual card requests.
4. Returned `values` are injected into each `IComponent`, overriding defaults while preserving layout and inline CSS overrides (`styles`).

In **Phase 2**, the orchestrator resolves against `synthetic-data/*.json`. In **Phase 3**, those same endpoints will be served by **Python + FastAPI**.
