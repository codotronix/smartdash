from datetime import date, timedelta
import math
import random
from typing import Any

from sqlalchemy import text
from sqlalchemy.orm import Session

from app.auth import hash_password
from app.database import Base, SessionLocal, engine
from app.models import (
    AiInsight,
    Country,
    DailyStoreMetric,
    EcommerceDailyFunnel,
    HourlyFootfallMetric,
    OperationalEvent,
    PageTemplate,
    RoleGlobalConfig,
    SensorHealthSnapshot,
    Sku,
    Store,
    User,
    Warehouse,
    WarehouseSkuInventory,
)

COUNTRIES = [
    {"code": "US", "name": "United States", "currency": "USD", "region": "North America"},
    {"code": "UK", "name": "United Kingdom", "currency": "USD", "region": "Europe"},
    {"code": "DE", "name": "Germany", "currency": "USD", "region": "Europe"},
    {"code": "JP", "name": "Japan", "currency": "USD", "region": "APAC"},
]

STORES = [
    # US
    {"id": "us-nyc-soho", "country_code": "US", "name": "NYC SoHo Flagship", "city": "New York", "format": "Flagship", "sqft": 18000, "base_rev": 78000, "base_footfall": 2550, "lat": 40.7233, "lng": -74.0030},
    {"id": "us-chi-loop", "country_code": "US", "name": "Chicago Loop", "city": "Chicago", "format": "Regional", "sqft": 9500, "base_rev": 46000, "base_footfall": 1460, "lat": 41.8818, "lng": -87.6232},
    {"id": "us-aus-dom", "country_code": "US", "name": "Austin Domain", "city": "Austin", "format": "Boutique", "sqft": 6400, "base_rev": 33000, "base_footfall": 980, "lat": 30.4021, "lng": -97.7253},
    {"id": "us-sf-union", "country_code": "US", "name": "SF Union Square", "city": "San Francisco", "format": "Flagship", "sqft": 14200, "base_rev": 61000, "base_footfall": 1980, "lat": 37.7879, "lng": -122.4075},
    # UK
    {"id": "uk-lon-regent", "country_code": "UK", "name": "London Regent St.", "city": "London", "format": "Flagship", "sqft": 14000, "base_rev": 69000, "base_footfall": 2210, "lat": 51.5101, "lng": -0.1342},
    {"id": "uk-man-arn", "country_code": "UK", "name": "Manchester Arndale", "city": "Manchester", "format": "Regional", "sqft": 8600, "base_rev": 38000, "base_footfall": 1290, "lat": 53.4839, "lng": -2.2414},
    {"id": "uk-edi-geo", "country_code": "UK", "name": "Edinburgh George St.", "city": "Edinburgh", "format": "Boutique", "sqft": 5900, "base_rev": 29000, "base_footfall": 890, "lat": 55.9533, "lng": -3.1965},
    {"id": "uk-bir-bull", "country_code": "UK", "name": "Birmingham Bullring", "city": "Birmingham", "format": "Regional", "sqft": 9100, "base_rev": 36000, "base_footfall": 1190, "lat": 52.4776, "lng": -1.8940},
    # DE
    {"id": "de-ber-mitte", "country_code": "DE", "name": "Berlin Mitte", "city": "Berlin", "format": "Flagship", "sqft": 11800, "base_rev": 42000, "base_footfall": 1390, "lat": 52.5200, "lng": 13.4050},
    {"id": "de-mun-max", "country_code": "DE", "name": "Munich Maximilianstr.", "city": "Munich", "format": "Regional", "sqft": 9400, "base_rev": 48000, "base_footfall": 1480, "lat": 48.1389, "lng": 11.5820},
    {"id": "de-ham-jung", "country_code": "DE", "name": "Hamburg Jungfernstieg", "city": "Hamburg", "format": "Regional", "sqft": 8100, "base_rev": 37000, "base_footfall": 1220, "lat": 53.5530, "lng": 9.9937},
    {"id": "de-fra-zeil", "country_code": "DE", "name": "Frankfurt Zeil", "city": "Frankfurt", "format": "Boutique", "sqft": 6800, "base_rev": 31000, "base_footfall": 1020, "lat": 50.1140, "lng": 8.6821},
    # JP
    {"id": "jp-tok-shibuya", "country_code": "JP", "name": "Tokyo Shibuya Flagship", "city": "Tokyo", "format": "Flagship", "sqft": 15500, "base_rev": 76000, "base_footfall": 2820, "lat": 35.6595, "lng": 139.7004},
    {"id": "jp-osa-shin", "country_code": "JP", "name": "Osaka Shinsaibashi", "city": "Osaka", "format": "Regional", "sqft": 10200, "base_rev": 52000, "base_footfall": 1840, "lat": 34.6723, "lng": 135.5013},
    {"id": "jp-kyo-kaw", "country_code": "JP", "name": "Kyoto Kawaramachi", "city": "Kyoto", "format": "Boutique", "sqft": 6100, "base_rev": 35000, "base_footfall": 1180, "lat": 35.0037, "lng": 135.7681},
    {"id": "jp-yok-min", "country_code": "JP", "name": "Yokohama Minato", "city": "Yokohama", "format": "Regional", "sqft": 8800, "base_rev": 41000, "base_footfall": 1410, "lat": 35.4549, "lng": 139.6317},
]

WAREHOUSES = [
    {"id": "wh-us-newark", "country_code": "US", "name": "Newark Hub", "same_day_sla_pct": 97.4, "same_day_k": 24, "next_day_k": 19, "standard_k": 8},
    {"id": "wh-uk-midlands", "country_code": "UK", "name": "Midlands Hub", "same_day_sla_pct": 96.8, "same_day_k": 18, "next_day_k": 15, "standard_k": 7},
    {"id": "wh-de-rotterdam", "country_code": "DE", "name": "Rotterdam EU Hub", "same_day_sla_pct": 94.9, "same_day_k": 21, "next_day_k": 17, "standard_k": 6},
    {"id": "wh-jp-tokyo", "country_code": "JP", "name": "Tokyo Bay Hub", "same_day_sla_pct": 98.2, "same_day_k": 26, "next_day_k": 14, "standard_k": 5},
]

SKUS = [
    {"sku": "AET-402", "name": "Merino Wool Overcoat", "category": "Outerwear"},
    {"sku": "AET-118", "name": "Carbon Trail Runner", "category": "Footwear"},
    {"sku": "AET-890", "name": "Everyday Tech Backpack", "category": "Accessories"},
    {"sku": "AET-255", "name": "Cashmere Crewneck", "category": "Knitwear"},
    {"sku": "AET-612", "name": "Weatherproof Field Jacket", "category": "Outerwear"},
]

DEMO_USERS = [
    {
        "id": "usr-ceo",
        "email": "maya.lin@aether.retail",
        "name": "Maya Lin",
        "title": "Global CEO",
        "role": "executive",
        "assigned_country": None,
        "assigned_store_id": None,
        "preferences": {"theme": "light"},
    },
    {
        "id": "usr-us-mgr",
        "email": "elena.rostova@aether.retail",
        "name": "Elena Rostova",
        "title": "US Country Director",
        "role": "country_manager",
        "assigned_country": "US",
        "assigned_store_id": None,
        "preferences": {"theme": "light"},
    },
    {
        "id": "usr-de-mgr",
        "email": "marcus.weber@aether.retail",
        "name": "Marcus Weber",
        "title": "Germany Country Director",
        "role": "country_manager",
        "assigned_country": "DE",
        "assigned_store_id": None,
        "preferences": {"theme": "dark"},
    },
    {
        "id": "usr-nyc-mgr",
        "email": "claire.vance@aether.retail",
        "name": "Claire Vance",
        "title": "Store Manager · NYC SoHo",
        "role": "store_manager",
        "assigned_country": "US",
        "assigned_store_id": "us-nyc-soho",
        "preferences": {"theme": "light"},
    },
    {
        "id": "usr-tok-mgr",
        "email": "kenji.sato@aether.retail",
        "name": "Kenji Sato",
        "title": "Store Manager · Tokyo Shibuya",
        "role": "store_manager",
        "assigned_country": "JP",
        "assigned_store_id": "jp-tok-shibuya",
        "preferences": {"theme": "light"},
    },
]


def _build_role_configs() -> dict[str, dict[str, Any]]:
    footer = {
        "copyrightInfo": "© 2026 SmartDash · Aether Retail Group Telemetry Platform",
        "links": [
            {"id": "foot-github", "title": "GitHub", "type": "link", "value": "https://github.com/codotronix/smartdash"},
            {"id": "foot-storybook", "title": "Storybook", "type": "link", "value": "https://codotronix.github.io/smartdash/storybook/"},
        ],
    }

    return {
        "executive": {
            "ai-chat": {"enabled": True, "name": "Ana"},
            "header": {
                "brandTitle": "SmartDash · Global Executive",
                "showSearchbar": True,
                "start": "nav-exec",
                "nav": [
                    {"id": "nav-exec", "title": "Executive Overview", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "executive-overview"}},
                    {"id": "nav-store", "title": "Store Intelligence", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "store-intelligence"}, "badge": "16"},
                    {
                        "id": "nav-operations",
                        "title": "Operations",
                        "type": "nesting",
                        "value": [
                            {"id": "nav-ecom", "title": "E-Commerce Funnel", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "ecommerce-funnel"}},
                            {"id": "nav-warehouse", "title": "Warehouse & Inventory", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "warehouse-inventory"}, "badge": "4 Hubs"},
                        ],
                    },
                    {"id": "nav-storybook", "title": "Storybook", "type": "link", "value": "https://codotronix.github.io/smartdash/storybook/"},
                ],
            },
            "footer": footer,
        },
        "country_manager": {
            "ai-chat": {"enabled": True, "name": "Ana"},
            "header": {
                "brandTitle": "SmartDash · Country Ops",
                "showSearchbar": True,
                "start": "nav-exec",
                "nav": [
                    {"id": "nav-exec", "title": "Country Overview", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "executive-overview"}},
                    {"id": "nav-store", "title": "Store Footfall & IoT", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "store-intelligence"}, "badge": "4"},
                    {"id": "nav-warehouse", "title": "Regional Warehouse", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "warehouse-inventory"}},
                    {"id": "nav-storybook", "title": "Storybook", "type": "link", "value": "https://codotronix.github.io/smartdash/storybook/"},
                ],
            },
            "footer": footer,
        },
        "store_manager": {
            "ai-chat": {"enabled": True, "name": "Ana"},
            "header": {
                "brandTitle": "SmartDash · Store Console",
                "showSearchbar": False,
                "start": "nav-store-home",
                "nav": [
                    {"id": "nav-store-home", "title": "My Store Pulse", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "store-overview"}},
                    {"id": "nav-store-sensors", "title": "Floor & Queue Ops", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "store-intelligence"}},
                    {"id": "nav-store-stock", "title": "Local Stock & Feed", "type": "callbackFn", "value": "loadPage", "data": {"pageId": "warehouse-inventory"}},
                ],
            },
            "footer": footer,
        },
    }


def _build_page_templates() -> list[dict[str, Any]]:
    """
    Returns distinct IPage JSON schemas per role + slug.
    Notice how `store_manager` has its own dedicated `store-overview` page template,
    and `country_manager` uses a store-comparison table on `executive-overview`.
    """
    exec_overview = {
        "id": "page-exec-overview",
        "slug": "executive-overview",
        "title": "Executive Omnichannel Overview",
        "subtitle": "Live 6-month SQLite telemetry · drill down from Global → Country → Store",
        "badge": "Executive",
        "compositions": {":400": "layout-mobile", "400:900": "layout-tablet", "900:": "layout-desktop"},
        "layouts": {
            "layout-mobile": {"id": "layout-mobile", "rowIds": ["row-summary", "row-insight-m", "row-trend-m", "row-donut-m", "row-quota-m", "row-comp-m", "row-stores-m"]},
            "layout-tablet": {"id": "layout-tablet", "rowIds": ["row-summary", "row-insight-m", "row-trend-m", "row-donut-quota", "row-comp-stores"]},
            "layout-desktop": {"id": "layout-desktop", "rowIds": ["row-summary", "row-trend-donut", "row-quota-comp", "row-stores-insight"]},
        },
        "rows": {
            "row-summary": {"id": "row-summary", "componentIds": ["exec-summary-strip"], "flexWidthRatio": "1"},
            "row-trend-donut": {"id": "row-trend-donut", "title": "Revenue Velocity & Channel Mix", "componentIds": ["exec-revenue-trend", "exec-channel-share"], "flexWidthRatio": "3:2"},
            "row-quota-comp": {"id": "row-quota-comp", "title": "Target Quota & Basket Comparison", "componentIds": ["exec-q4-quota", "exec-store-vs-online"], "flexWidthRatio": "1:1"},
            "row-stores-insight": {"id": "row-stores-insight", "title": "Top Stores & AI Operations Signal", "componentIds": ["exec-top-stores", "exec-ai-insight"], "flexWidthRatio": "3:2"},
            "row-insight-m": {"id": "row-insight-m", "componentIds": ["exec-ai-insight"], "flexWidthRatio": "1"},
            "row-trend-m": {"id": "row-trend-m", "componentIds": ["exec-revenue-trend"], "flexWidthRatio": "1"},
            "row-donut-m": {"id": "row-donut-m", "componentIds": ["exec-channel-share"], "flexWidthRatio": "1"},
            "row-quota-m": {"id": "row-quota-m", "componentIds": ["exec-q4-quota"], "flexWidthRatio": "1"},
            "row-comp-m": {"id": "row-comp-m", "componentIds": ["exec-store-vs-online"], "flexWidthRatio": "1"},
            "row-stores-m": {"id": "row-stores-m", "componentIds": ["exec-top-stores"], "flexWidthRatio": "1"},
            "row-donut-quota": {"id": "row-donut-quota", "componentIds": ["exec-channel-share", "exec-q4-quota"], "flexWidthRatio": "1:1"},
            "row-comp-stores": {"id": "row-comp-stores", "componentIds": ["exec-store-vs-online", "exec-top-stores"], "flexWidthRatio": "1:1"},
        },
        "components": {
            "exec-summary-strip": {
                "id": "exec-summary-strip",
                "templateId": "multi-metric",
                "title": "Omnichannel Pulse",
                "subtitle": "Aggregated from daily store & app metrics",
                "badge": "Live SQLite",
                "isCollapsible": False,
                "columns": 4,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [
                    {"name": "grossRevenue", "type": "number", "value": {"label": "Gross Sales", "amount": 0}},
                    {"name": "grossRevenueTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                    {"name": "totalOrders", "type": "number", "value": {"label": "Total Orders", "amount": 0}},
                    {"name": "totalOrdersTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                    {"name": "blendedAov", "type": "number", "value": {"label": "Blended AOV", "amount": 0}},
                    {"name": "blendedAovTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                    {"name": "returnRate", "type": "number", "value": {"label": "Return Rate", "amount": 0}},
                    {"name": "returnRateTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                ],
            },
            "exec-revenue-trend": {
                "id": "exec-revenue-trend",
                "templateId": "line-area-chart",
                "title": "Revenue Split Over Selected Window",
                "subtitle": "Physical Stores vs. Digital App & Web",
                "isCollapsible": True,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [
                    {"name": "total7d", "type": "number", "value": {"amount": 0}},
                    {"name": "total7dTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                    {"name": "revenueSeries", "type": "line-chart", "value": {"series": [], "data": []}},
                ],
            },
            "exec-channel-share": {
                "id": "exec-channel-share",
                "templateId": "donut-chart",
                "title": "Revenue by Channel",
                "subtitle": "Channel share in active scope",
                "isCollapsible": True,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [{"name": "channelDonut", "type": "donut-chart", "value": {"segments": []}}],
            },
            "exec-q4-quota": {
                "id": "exec-q4-quota",
                "templateId": "progress-goal",
                "title": "Revenue Target Attainment",
                "subtitle": "Selected period vs. target pace",
                "isCollapsible": True,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [
                    {"name": "quota", "type": "progress", "value": {"current": 0, "target": 100}},
                    {"name": "note", "type": "text", "value": ""},
                ],
            },
            "exec-store-vs-online": {
                "id": "exec-store-vs-online",
                "templateId": "comparison-metric",
                "title": "Basket Size: Store vs. App",
                "subtitle": "Average order value comparison",
                "isCollapsible": true if False else True,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [
                    {"name": "storeAov", "type": "number", "value": {"amount": 0}},
                    {"name": "onlineAov", "type": "number", "value": {"amount": 0}},
                    {"name": "aovDiff", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                ],
            },
            "exec-top-stores": {
                "id": "exec-top-stores",
                "templateId": "sparkline-list",
                "title": "Top Performing Stores",
                "subtitle": "Revenue & conversion in current scope",
                "isCollapsible": True,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [{"name": "stores", "type": "ranked-list", "value": {"items": []}}],
            },
            "exec-ai-insight": {
                "id": "exec-ai-insight",
                "templateId": "insight-callout",
                "title": "AI Operations Recommendation",
                "badge": "SmartDash AI",
                "isCollapsible": False,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [{"name": "insight", "type": "insight", "value": {"severity": "info", "headline": "Loading...", "description": ""}}],
            },
        },
    }

    country_overview = {
        **exec_overview,
        "id": "page-country-overview",
        "title": "Country Retail Overview",
        "subtitle": "Comparative store analytics & drill-down for your assigned country",
        "badge": "Country View",
        "layouts": {
            "layout-mobile": {"id": "layout-mobile", "rowIds": ["row-summary", "row-insight-m", "row-trend-m", "row-table-m", "row-stores-m"]},
            "layout-tablet": {"id": "layout-tablet", "rowIds": ["row-summary", "row-trend-m", "row-table-m", "row-stores-insight"]},
            "layout-desktop": {"id": "layout-desktop", "rowIds": ["row-summary", "row-trend-donut", "row-country-table", "row-stores-insight"]},
        },
        "rows": {
            **exec_overview["rows"],
            "row-country-table": {"id": "row-country-table", "title": "Store-by-Store Country Comparison", "componentIds": ["country-store-table"], "flexWidthRatio": "1"},
            "row-table-m": {"id": "row-table-m", "componentIds": ["country-store-table"], "flexWidthRatio": "1"},
        },
        "components": {
            **exec_overview["components"],
            "country-store-table": {
                "id": "country-store-table",
                "templateId": "data-table",
                "title": "Stores Under Your Country Scope",
                "subtitle": "Click column headers to compare revenue, footfall & queue SLA",
                "isCollapsible": True,
                "api": "/api/v1/retail/executive",
                "values": {},
                "fields": [{"name": "countryStoresTable", "type": "table", "value": {"columns": [], "rows": []}}],
            },
        },
    }

    store_overview = {
        "id": "page-store-overview",
        "slug": "store-overview",
        "title": "My Store Operations Pulse",
        "subtitle": "Dedicated store-manager command center scoped to your location",
        "badge": "Store Manager",
        "compositions": {":600": "layout-mobile", "600:": "layout-desktop"},
        "layouts": {
            "layout-mobile": {"id": "layout-mobile", "rowIds": ["row-summary", "row-ai-m", "row-trend-m", "row-quota-m", "row-comp-m"]},
            "layout-desktop": {"id": "layout-desktop", "rowIds": ["row-summary", "row-trend-ai", "row-quota-comp"]},
        },
        "rows": {
            "row-summary": {"id": "row-summary", "componentIds": ["exec-summary-strip"], "flexWidthRatio": "1"},
            "row-trend-ai": {"id": "row-trend-ai", "title": "Store Revenue Velocity & Local AI Signal", "componentIds": ["exec-revenue-trend", "exec-ai-insight"], "flexWidthRatio": "3:2"},
            "row-quota-comp": {"id": "row-quota-comp", "title": "Store Target & Basket Comparison", "componentIds": ["exec-q4-quota", "exec-store-vs-online"], "flexWidthRatio": "1:1"},
            "row-ai-m": {"id": "row-ai-m", "componentIds": ["exec-ai-insight"], "flexWidthRatio": "1"},
            "row-trend-m": {"id": "row-trend-m", "componentIds": ["exec-revenue-trend"], "flexWidthRatio": "1"},
            "row-quota-m": {"id": "row-quota-m", "componentIds": ["exec-q4-quota"], "flexWidthRatio": "1"},
            "row-comp-m": {"id": "row-comp-m", "componentIds": ["exec-store-vs-online"], "flexWidthRatio": "1"},
        },
        "components": {
            k: exec_overview["components"][k]
            for k in ["exec-summary-strip", "exec-revenue-trend", "exec-ai-insight", "exec-q4-quota", "exec-store-vs-online"]
        },
    }

    store_intel = {
        "id": "page-store-intel",
        "slug": "store-intelligence",
        "title": "In-Store Sensor & Footfall Intelligence",
        "subtitle": "Edge computer-vision footfall, checkout queue SLAs, and hardware telemetry",
        "badge": "IoT & Vision",
        "compositions": {":400": "layout-mobile", "400:900": "layout-tablet", "900:": "layout-desktop"},
        "layouts": {
            "layout-mobile": {"id": "layout-mobile", "rowIds": ["row-footfall-m", "row-sla-m", "row-dwell-m", "row-heatmap-m", "row-scatter-m", "row-health-m"]},
            "layout-tablet": {"id": "layout-tablet", "rowIds": ["row-kpis-t", "row-heatmap-m", "row-scatter-health"]},
            "layout-desktop": {"id": "layout-desktop", "rowIds": ["row-top-kpis", "row-heatmap-scatter", "row-health"]},
        },
        "rows": {
            "row-top-kpis": {"id": "row-top-kpis", "componentIds": ["store-footfall-kpi", "store-queue-sla", "store-dwell-kpi"], "flexWidthRatio": "1:1:1"},
            "row-kpis-t": {"id": "row-kpis-t", "componentIds": ["store-footfall-kpi", "store-queue-sla"], "flexWidthRatio": "1:1"},
            "row-heatmap-scatter": {"id": "row-heatmap-scatter", "title": "Spatial Traffic & Revenue Correlation", "componentIds": ["store-footfall-heatmap", "store-scatter"], "flexWidthRatio": "1:1"},
            "row-health": {"id": "row-health", "title": "Edge Camera & POS Terminal Health", "componentIds": ["store-sensor-health"], "flexWidthRatio": "1"},
            "row-footfall-m": {"id": "row-footfall-m", "componentIds": ["store-footfall-kpi"], "flexWidthRatio": "1"},
            "row-sla-m": {"id": "row-sla-m", "componentIds": ["store-queue-sla"], "flexWidthRatio": "1"},
            "row-dwell-m": {"id": "row-dwell-m", "componentIds": ["store-dwell-kpi"], "flexWidthRatio": "1"},
            "row-heatmap-m": {"id": "row-heatmap-m", "componentIds": ["store-footfall-heatmap"], "flexWidthRatio": "1"},
            "row-scatter-m": {"id": "row-scatter-m", "componentIds": ["store-scatter"], "flexWidthRatio": "1"},
            "row-health-m": {"id": "row-health-m", "componentIds": ["store-sensor-health"], "flexWidthRatio": "1"},
            "row-scatter-health": {"id": "row-scatter-health", "componentIds": ["store-scatter", "store-sensor-health"], "flexWidthRatio": "1:1"},
        },
        "components": {
            "store-footfall-kpi": {
                "id": "store-footfall-kpi",
                "templateId": "kpi-metric",
                "title": "Store Footfall",
                "subtitle": "Unique entries in selected window",
                "isCollapsible": False,
                "api": "/api/v1/retail/stores",
                "values": {},
                "fields": [
                    {"name": "footfall", "type": "number", "value": {"amount": 0}},
                    {"name": "footfallTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                    {"name": "footfallSpark", "type": "sparkline", "value": {"points": []}},
                ],
            },
            "store-queue-sla": {
                "id": "store-queue-sla",
                "templateId": "radial-gauge",
                "title": "Checkout Queue SLA",
                "subtitle": "Wait time < 2 minutes",
                "isCollapsible": False,
                "api": "/api/v1/retail/stores",
                "values": {},
                "fields": [
                    {"name": "queueSla", "type": "radial-chart", "value": {"value": 0, "label": "SLA"}},
                    {"name": "note", "type": "text", "value": ""},
                ],
            },
            "store-dwell-kpi": {
                "id": "store-dwell-kpi",
                "templateId": "kpi-metric",
                "title": "Avg Zone Dwell Time",
                "subtitle": "Apparel & footwear zones",
                "isCollapsible": False,
                "api": "/api/v1/retail/stores",
                "values": {},
                "fields": [
                    {"name": "dwell", "type": "number", "value": {"amount": 0}},
                    {"name": "dwellTrend", "type": "trend", "value": {"delta": 0, "direction": "flat"}},
                ],
            },
            "store-footfall-heatmap": {
                "id": "store-footfall-heatmap",
                "templateId": "heatmap",
                "title": "Hourly Footfall Intensity",
                "subtitle": "Avg visitors per hour across weekday slots",
                "isCollapsible": True,
                "api": "/api/v1/retail/stores",
                "values": {},
                "fields": [{"name": "heatmap", "type": "heatmap", "value": {"xLabels": [], "yLabels": [], "cells": []}}],
            },
            "store-scatter": {
                "id": "store-scatter",
                "templateId": "scatter-chart",
                "title": "Footfall vs. Daily Store Revenue",
                "subtitle": "Bubble size = store square footage",
                "isCollapsible": True,
                "api": "/api/v1/retail/stores",
                "values": {},
                "fields": [{"name": "scatter", "type": "scatter-chart", "value": {"xLabel": "Footfall", "yLabel": "Revenue", "points": []}}],
            },
            "store-sensor-health": {
                "id": "store-sensor-health",
                "templateId": "system-health",
                "title": "Edge Telemetry & Hardware Status",
                "subtitle": "Cameras, POS terminals & RFID shelves",
                "isCollapsible": True,
                "api": "/api/v1/retail/stores",
                "values": {},
                "fields": [{"name": "sensors", "type": "health-status", "value": {"services": []}}],
            },
        },
    }

    ecommerce_funnel = {
        "id": "page-ecommerce-funnel",
        "slug": "ecommerce-funnel",
        "title": "E-Commerce & Conversion Funnel",
        "subtitle": "Digital shopper journey, attribution channels, and monthly buyer retention",
        "badge": "App & Web",
        "compositions": {":600": "layout-mobile", "600:": "layout-desktop"},
        "layouts": {
            "layout-mobile": {"id": "layout-mobile", "rowIds": ["row-funnel-m", "row-ref-m", "row-bars-m", "row-cohort-m"]},
            "layout-desktop": {"id": "layout-desktop", "rowIds": ["row-funnel-ref", "row-bars-cohort"]},
        },
        "rows": {
            "row-funnel-ref": {"id": "row-funnel-ref", "title": "Acquisition & Checkout Conversion", "componentIds": ["ecom-funnel", "ecom-referrers"], "flexWidthRatio": "3:2"},
            "row-bars-cohort": {"id": "row-bars-cohort", "title": "Platform Performance & Retention", "componentIds": ["ecom-channel-bars", "ecom-cohort-retention"], "flexWidthRatio": "1:1"},
            "row-funnel-m": {"id": "row-funnel-m", "componentIds": ["ecom-funnel"], "flexWidthRatio": "1"},
            "row-ref-m": {"id": "row-ref-m", "componentIds": ["ecom-referrers"], "flexWidthRatio": "1"},
            "row-bars-m": {"id": "row-bars-m", "componentIds": ["ecom-channel-bars"], "flexWidthRatio": "1"},
            "row-cohort-m": {"id": "row-cohort-m", "componentIds": ["ecom-cohort-retention"], "flexWidthRatio": "1"},
        },
        "components": {
            "ecom-funnel": {
                "id": "ecom-funnel",
                "templateId": "funnel",
                "title": "Shopper Checkout Funnel",
                "subtitle": "Conversion across selected timeline",
                "isCollapsible": True,
                "api": "/api/v1/retail/ecommerce",
                "values": {},
                "fields": [{"name": "funnel", "type": "funnel", "value": {"steps": []}}],
            },
            "ecom-referrers": {
                "id": "ecom-referrers",
                "templateId": "ranked-breakdown",
                "title": "Traffic Acquisition Channels",
                "subtitle": "Attributed digital sessions",
                "isCollapsible": True,
                "api": "/api/v1/retail/ecommerce",
                "values": {},
                "fields": [{"name": "referrers", "type": "ranked-list", "value": {"items": []}}],
            },
            "ecom-channel-bars": {
                "id": "ecom-channel-bars",
                "templateId": "bar-chart",
                "title": "Conversion & Repeat Rate by Platform",
                "subtitle": "Native mobile apps vs. web",
                "isCollapsible": True,
                "api": "/api/v1/retail/ecommerce",
                "values": {},
                "fields": [{"name": "channelBars", "type": "bar-chart", "value": {"series": [], "data": []}}],
            },
            "ecom-cohort-retention": {
                "id": "ecom-cohort-retention",
                "templateId": "heatmap",
                "title": "Monthly Buyer Cohort Retention",
                "subtitle": "Repeat purchase rate by signup month",
                "isCollapsible": True,
                "api": "/api/v1/retail/ecommerce",
                "values": {},
                "fields": [{"name": "retention", "type": "heatmap", "value": {"xLabels": [], "yLabels": [], "cells": []}}],
            },
        },
    }

    warehouse_inventory = {
        "id": "page-warehouse-inventory",
        "slug": "warehouse-inventory",
        "title": "Warehouse & Inventory Operations",
        "subtitle": "Regional fulfillment SLAs, SKU stockout risk, and automated replenishment",
        "badge": "Supply Chain",
        "compositions": {":600": "layout-mobile", "600:": "layout-desktop"},
        "layouts": {
            "layout-mobile": {"id": "layout-mobile", "rowIds": ["row-ai-m", "row-sla-m", "row-bars-m", "row-table-m", "row-feed-m"]},
            "layout-desktop": {"id": "layout-desktop", "rowIds": ["row-top-sla-ai", "row-bars-feed", "row-table"]},
        },
        "rows": {
            "row-top-sla-ai": {"id": "row-top-sla-ai", "componentIds": ["wh-fulfillment-sla", "wh-ai-insight"], "flexWidthRatio": "2:3"},
            "row-bars-feed": {"id": "row-bars-feed", "title": "Hub Throughput & Operations Feed", "componentIds": ["wh-region-bars", "wh-activity"], "flexWidthRatio": "3:2"},
            "row-table": {"id": "row-table", "title": "Inventory Risk Watchlist", "componentIds": ["wh-sku-table"], "flexWidthRatio": "1"},
            "row-ai-m": {"id": "row-ai-m", "componentIds": ["wh-ai-insight"], "flexWidthRatio": "1"},
            "row-sla-m": {"id": "row-sla-m", "componentIds": ["wh-fulfillment-sla"], "flexWidthRatio": "1"},
            "row-bars-m": {"id": "row-bars-m", "componentIds": ["wh-region-bars"], "flexWidthRatio": "1"},
            "row-table-m": {"id": "row-table-m", "componentIds": ["wh-sku-table"], "flexWidthRatio": "1"},
            "row-feed-m": {"id": "row-feed-m", "componentIds": ["wh-activity"], "flexWidthRatio": "1"},
        },
        "components": {
            "wh-fulfillment-sla": {
                "id": "wh-fulfillment-sla",
                "templateId": "progress-goal",
                "title": "Same-Day Dispatch SLA",
                "subtitle": "Orders shipped before 4:00 PM cutoff",
                "isCollapsible": False,
                "api": "/api/v1/retail/warehouse",
                "values": {},
                "fields": [
                    {"name": "sla", "type": "progress", "value": {"current": 0, "target": 100}},
                    {"name": "note", "type": "text", "value": ""},
                ],
            },
            "wh-ai-insight": {
                "id": "wh-ai-insight",
                "templateId": "insight-callout",
                "title": "Supply Chain Anomaly Alert",
                "badge": "AI Forecast",
                "isCollapsible": False,
                "api": "/api/v1/retail/warehouse",
                "values": {},
                "fields": [{"name": "insight", "type": "insight", "value": {"severity": "warning", "headline": "Loading...", "description": ""}}],
            },
            "wh-region-bars": {
                "id": "wh-region-bars",
                "templateId": "bar-chart",
                "title": "Weekly Parcel Volume by Hub",
                "subtitle": "Thousands of orders by shipping tier",
                "isCollapsible": True,
                "api": "/api/v1/retail/warehouse",
                "values": {},
                "fields": [{"name": "regionShipments", "type": "bar-chart", "value": {"series": [], "data": []}}],
            },
            "wh-activity": {
                "id": "wh-activity",
                "templateId": "activity-feed",
                "title": "Warehouse & Replenishment Log",
                "subtitle": "Live WMS & RFID events",
                "isCollapsible": True,
                "api": "/api/v1/retail/warehouse",
                "values": {},
                "fields": [{"name": "events", "type": "activity-feed", "value": {"events": []}}],
            },
            "wh-sku-table": {
                "id": "wh-sku-table",
                "templateId": "data-table",
                "title": "Critical SKU Stockout Watchlist",
                "subtitle": "Sorted by days of inventory cover remaining",
                "isCollapsible": True,
                "api": "/api/v1/retail/warehouse",
                "values": {},
                "fields": [{"name": "skuTable", "type": "table", "value": {"columns": [], "rows": []}}],
            },
        },
    }

    return [
        # Executive templates
        {"id": "executive:executive-overview", "role": "executive", "slug": "executive-overview", "page_json": exec_overview},
        {"id": "executive:store-intelligence", "role": "executive", "slug": "store-intelligence", "page_json": store_intel},
        {"id": "executive:ecommerce-funnel", "role": "executive", "slug": "ecommerce-funnel", "page_json": ecommerce_funnel},
        {"id": "executive:warehouse-inventory", "role": "executive", "slug": "warehouse-inventory", "page_json": warehouse_inventory},
        # Country manager templates
        {"id": "country_manager:executive-overview", "role": "country_manager", "slug": "executive-overview", "page_json": country_overview},
        {"id": "country_manager:store-intelligence", "role": "country_manager", "slug": "store-intelligence", "page_json": store_intel},
        {"id": "country_manager:warehouse-inventory", "role": "country_manager", "slug": "warehouse-inventory", "page_json": warehouse_inventory},
        # Store manager templates
        {"id": "store_manager:store-overview", "role": "store_manager", "slug": "store-overview", "page_json": store_overview},
        {"id": "store_manager:store-intelligence", "role": "store_manager", "slug": "store-intelligence", "page_json": store_intel},
        {"id": "store_manager:warehouse-inventory", "role": "store_manager", "slug": "warehouse-inventory", "page_json": warehouse_inventory},
    ]


def _sync_configs_and_templates(db: Session) -> None:
    for role, cfg in _build_role_configs().items():
        existing = db.get(RoleGlobalConfig, role)
        if existing:
            existing.config_json = cfg
        else:
            db.add(RoleGlobalConfig(role=role, config_json=cfg))

    for tpl in _build_page_templates():
        existing_tpl = db.get(PageTemplate, tpl["id"])
        if existing_tpl:
            existing_tpl.page_json = tpl["page_json"]
        else:
            db.add(PageTemplate(**tpl))
    db.commit()


def _ensure_store_coordinates(db: Session) -> None:
    """Backfill latitude/longitude columns on existing SQLite stores tables without wiping data."""
    cols = {row[1] for row in db.execute(text("PRAGMA table_info(stores)")).fetchall()}
    if "latitude" not in cols:
        db.execute(text("ALTER TABLE stores ADD COLUMN latitude FLOAT NOT NULL DEFAULT 0.0"))
    if "longitude" not in cols:
        db.execute(text("ALTER TABLE stores ADD COLUMN longitude FLOAT NOT NULL DEFAULT 0.0"))
    for s in STORES:
        db.execute(
            text("UPDATE stores SET latitude = :lat, longitude = :lng WHERE id = :id"),
            {"lat": s["lat"], "lng": s["lng"], "id": s["id"]},
        )
    db.commit()


def seed_database(db: Session, reset: bool = False) -> None:
    if reset:
        Base.metadata.drop_all(bind=db.get_bind())
    Base.metadata.create_all(bind=db.get_bind())
    _ensure_store_coordinates(db)
    _sync_configs_and_templates(db)

    if db.query(Country).count() > 0:
        return

    rng = random.Random(42)

    for c in COUNTRIES:
        db.add(Country(**c))

    for s in STORES:
        db.add(Store(
            id=s["id"],
            country_code=s["country_code"],
            name=s["name"],
            city=s["city"],
            format=s["format"],
            sqft=s["sqft"],
            latitude=s["lat"],
            longitude=s["lng"],
        ))

    for w in WAREHOUSES:
        db.add(Warehouse(**w))

    for sk in SKUS:
        db.add(Sku(**sk))

    # Warehouse inventory across 4 hubs
    inventory_rows = [
        ("wh-de-rotterdam", "AET-402", 142, 2.4, "Critical"),
        ("wh-us-newark", "AET-118", 410, 4.8, "Low"),
        ("wh-jp-tokyo", "AET-890", 1840, 18.2, "Healthy"),
        ("wh-uk-midlands", "AET-255", 215, 3.1, "Low"),
        ("wh-us-newark", "AET-402", 920, 14.5, "Healthy"),
        ("wh-de-rotterdam", "AET-612", 310, 5.2, "Low"),
        ("wh-jp-tokyo", "AET-118", 1250, 15.0, "Healthy"),
        ("wh-uk-midlands", "AET-612", 780, 12.1, "Healthy"),
    ]
    for wh_id, sku, on_hand, days_cover, risk in inventory_rows:
        db.add(WarehouseSkuInventory(warehouse_id=wh_id, sku=sku, on_hand=on_hand, days_cover=days_cover, risk_status=risk))

    # Users (demo password = "demo")
    default_pw = hash_password("demo")
    for u in DEMO_USERS:
        db.add(User(**u, password_hash=default_pw))

    # 180 days (6 months) of daily metrics for all 16 stores
    today = date(2026, 12, 13)
    start_day = today - timedelta(days=179)

    for day_offset in range(180):
        current_date = start_day + timedelta(days=day_offset)
        weekday = current_date.weekday()  # 0=Mon..6=Sun
        weekend_boost = 1.24 if weekday in (4, 5) else 1.08 if weekday == 6 else 0.94
        seasonal_trend = 1.0 + (day_offset / 180.0) * 0.14  # steady 6-month growth

        for store in STORES:
            noise = rng.uniform(0.92, 1.09)
            berlin_drag = 0.92 if store["id"] == "de-ber-mitte" and day_offset > 140 else 1.0
            store_rev = round(store["base_rev"] * weekend_boost * seasonal_trend * noise * berlin_drag, 2)
            online_rev = round(store_rev * rng.uniform(0.56, 0.68), 2)
            footfall = int(store["base_footfall"] * weekend_boost * (1.0 + (day_offset / 180.0) * 0.08) * rng.uniform(0.93, 1.08))
            conv = round(min(38.0, max(18.0, (store_rev / max(1, footfall)) * 0.9 + rng.uniform(-1.5, 1.5))), 2)
            orders = max(1, int((store_rev + online_rev) / rng.uniform(82, 92)))
            dwell = round(rng.uniform(15.5, 21.8), 1)
            queue_sla = round(89.5 if store["id"] == "de-ber-mitte" else rng.uniform(93.2, 98.4), 1)
            return_rate = round(rng.uniform(3.4, 4.9), 2)

            db.add(DailyStoreMetric(
                store_id=store["id"],
                metric_date=current_date,
                store_revenue=store_rev,
                online_revenue=online_rev,
                orders=orders,
                footfall=footfall,
                conversion_rate=conv,
                avg_dwell_min=dwell,
                queue_sla_pct=queue_sla,
                return_rate_pct=return_rate,
            ))

        # Daily ecommerce funnel per country
        for c in COUNTRIES:
            country_mult = {"US": 1.4, "JP": 1.1, "UK": 0.9, "DE": 0.85}[c["code"]]
            sessions = int(4200 * country_mult * weekend_boost * seasonal_trend * rng.uniform(0.94, 1.06))
            views = int(sessions * rng.uniform(0.56, 0.62))
            bag = int(views * rng.uniform(0.30, 0.35))
            checkout = int(bag * rng.uniform(0.50, 0.56))
            completed = int(checkout * rng.uniform(0.64, 0.70))
            db.add(EcommerceDailyFunnel(
                country_code=c["code"],
                metric_date=current_date,
                sessions=sessions,
                product_views=views,
                add_to_bag=bag,
                checkout_started=checkout,
                completed_orders=completed,
            ))

    # Hourly footfall heatmap per store
    weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    hour_slots = ["10am", "12pm", "2pm", "4pm", "6pm", "8pm"]
    hour_curve = {"10am": 0.45, "12pm": 0.78, "2pm": 0.85, "4pm": 0.95, "6pm": 1.0, "8pm": 0.52}
    for store in STORES:
        scale = store["base_footfall"] / 2000.0
        for wd in weekdays:
            wd_mult = 1.32 if wd in ("Fri", "Sat") else 1.1 if wd == "Sun" else 0.92
            for hs in hour_slots:
                val = int(680 * scale * wd_mult * hour_curve[hs] * (0.95 + 0.1 * math.sin(len(store["id"]))))
                db.add(HourlyFootfallMetric(store_id=store["id"], weekday=wd, hour_slot=hs, avg_visitors=val))

    # Sensor health per store
    for store in STORES:
        is_degraded = store["country_code"] == "DE"
        db.add_all([
            SensorHealthSnapshot(store_id=store["id"], service_name="Edge Vision Footfall Cameras", region_label=store["city"], status="operational", uptime_percent=99.92, latency_ms=42),
            SensorHealthSnapshot(store_id=store["id"], service_name="In-Store POS Terminals", region_label=store["city"], status="operational", uptime_percent=99.99, latency_ms=65),
            SensorHealthSnapshot(store_id=store["id"], service_name="Smart Shelf RFID Readers", region_label=store["city"], status="degraded" if is_degraded else "operational", uptime_percent=98.15 if is_degraded else 99.78, latency_ms=310 if is_degraded else 54),
            SensorHealthSnapshot(store_id=store["id"], service_name="Zone Dwell BLE Beacons", region_label=store["city"], status="operational", uptime_percent=99.84, latency_ms=29),
        ])

    # Operational events
    db.add_all([
        OperationalEvent(country_code="DE", store_id="de-ber-mitte", actor="Auto-Replenish AI", action="created transfer order", target="800 units AET-402 → Rotterdam EU Hub", timestamp_label="8m ago", tone="info"),
        OperationalEvent(country_code="JP", store_id="jp-tok-shibuya", actor="Tokyo Bay WMS", action="cleared morning wave", target="4,120 parcels", timestamp_label="34m ago", tone="positive"),
        OperationalEvent(country_code="DE", store_id="de-ber-mitte", actor="EU RFID Gateway", action="reported packet loss on", target="Dock 4 Scanner", timestamp_label="1h ago", tone="warning"),
        OperationalEvent(country_code="US", store_id="us-nyc-soho", actor="Newark Hub", action="completed priority restock for", target="NYC SoHo Flagship", timestamp_label="2h ago", tone="positive"),
    ])

    # AI insights across roles & pages
    db.add_all([
        AiInsight(scope_role="executive", country_code=None, store_id=None, page_slug="executive-overview", severity="positive", headline="Tokyo Shibuya & NYC SoHo weekend conversion surged 21%", description="Sub-90s checkout wait times drove +14% impulse accessory attach rates. Replicating 2 floating mobile POS units in Berlin Mitte is projected to lift weekly store revenue by $42K.", metric_impact="+$42K/wk est.", action_label="View Staffing Plan"),
        AiInsight(scope_role="country_manager", country_code="US", store_id=None, page_slug="executive-overview", severity="positive", headline="US Flagships outperforming regional baseline by 18.4%", description="NYC SoHo and SF Union Square show strong mobile-POS adoption; expanding click-and-collect lockers in Chicago Loop can capture an additional $26K/wk.", metric_impact="+$26K/wk est.", action_label="Drill Into Chicago Loop"),
        AiInsight(scope_role="country_manager", country_code="DE", store_id=None, page_slug="executive-overview", severity="warning", headline="Berlin Mitte queue wait times rose 19% over last 14 days", description="Peak Friday 4–8pm traffic exceeded 2m checkout SLA; reallocating 2 floor associates to express POS restores 95%+ SLA compliance.", metric_impact="SLA recovery", action_label="Inspect Berlin Mitte"),
        AiInsight(scope_role="store_manager", country_code="US", store_id="us-nyc-soho", page_slug="store-overview", severity="positive", headline="SoHo Saturday afternoon footfall hit 6-month high", description="Dwell time in Footwear Zone rose to 21.4 min. Pre-staging top-selling size runs at Floor 1 stockroom cuts runner wait time by 35%.", metric_impact="+12% conversion", action_label="Open Floor Checklist"),
        AiInsight(scope_role="store_manager", country_code="JP", store_id="jp-tok-shibuya", page_slug="store-overview", severity="positive", headline="Shibuya tax-free express lane boosted AOV by $18", description="Bilingual mobile checkout lanes kept queue SLA at 97.8% despite 2,800+ daily weekend visitors.", metric_impact="+$18 AOV", action_label="Review Shift Roster"),
        AiInsight(scope_role="executive", country_code=None, store_id=None, page_slug="warehouse-inventory", severity="warning", headline="Winter SKU AET-402 projected to stock out in Rotterdam within 58 hours", description="EU cold-front demand is running 2.3x above baseline. Rerouting 800 units from Newark surplus avoids an estimated $94K in lost weekend sales.", metric_impact="$94K at risk", action_label="Approve Inter-Hub Transfer"),
    ])

    db.commit()


if __name__ == "__main__":
    with SessionLocal() as session:
        seed_database(session, reset=True)
        print("Seeded SQLite database at be/smartdash.db with 180 days of global retail telemetry.")
