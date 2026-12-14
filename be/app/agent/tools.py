from dataclasses import dataclass
from pathlib import Path
from typing import Any
import uuid

from langchain_core.runnables import RunnableConfig
from langchain_core.tools import tool
from sqlalchemy.orm import Session

from app.auth import resolve_effective_scope
from app.models import (
    AiInsight,
    Country,
    OperationalEvent,
    PageTemplate,
    Sku,
    Store,
    TransferProposal,
    User,
    Warehouse,
    WarehouseSkuInventory,
)
from app.schemas import BatchedComponentSpec, DateRangeKey
from app.services.retail_analytics import (
    compute_ecommerce_batch,
    compute_executive_batch,
    compute_stores_batch,
    compute_warehouse_batch,
)


@dataclass
class AgentRuntimeContext:
    db: Session
    user: User
    ui_context: dict[str, Any]


def _get_runtime(config: RunnableConfig) -> AgentRuntimeContext:
    configurable = config.get("configurable", {})
    runtime = configurable.get("runtime")
    if not isinstance(runtime, AgentRuntimeContext):
        raise RuntimeError("Missing AgentRuntimeContext in RunnableConfig")
    return runtime


def _validate_scope_request(
    runtime: AgentRuntimeContext,
    requested_country: str | None = None,
    requested_store_id: str | None = None,
) -> tuple[Any, dict[str, Any] | None]:
    """
    Enforces RBAC boundaries and returns an explicit RBAC_DENIED error payload if
    the user asks for a country or store outside their permitted scope.
    """
    user = runtime.user
    if user.role == "store_manager":
        if requested_store_id and requested_store_id != user.assigned_store_id:
            return None, {
                "status": "RBAC_DENIED",
                "message": (
                    f"Access restricted: your role ({user.title}) is scoped exclusively to "
                    f"store '{user.assigned_store_id}'. You cannot query '{requested_store_id}'."
                ),
            }
        if requested_country and requested_country != user.assigned_country:
            return None, {
                "status": "RBAC_DENIED",
                "message": (
                    f"Access restricted: your role ({user.title}) is scoped exclusively to "
                    f"store '{user.assigned_store_id}'."
                ),
            }
    elif user.role == "country_manager":
        if requested_country and requested_country != user.assigned_country:
            return None, {
                "status": "RBAC_DENIED",
                "message": (
                    f"Access restricted: your role ({user.title}) is scoped to country "
                    f"'{user.assigned_country}' only. You cannot query '{requested_country}'."
                ),
            }
        if requested_store_id:
            st = runtime.db.get(Store, requested_store_id)
            if not st or st.country_code != user.assigned_country:
                return None, {
                    "status": "RBAC_DENIED",
                    "message": (
                        f"Access restricted: store '{requested_store_id}' is outside your assigned "
                        f"country '{user.assigned_country}'."
                    ),
                }

    scope = resolve_effective_scope(
        runtime.db,
        user,
        requested_country=requested_country,
        requested_store_id=requested_store_id,
    )
    return scope, None


@tool
def get_user_scope_and_context(config: RunnableConfig) -> dict[str, Any]:
    """Return the logged-in user's role, RBAC scope, active dashboard page, timeline, and drill-down filters."""
    rt = _get_runtime(config)
    scope = resolve_effective_scope(
        rt.db,
        rt.user,
        rt.ui_context.get("countryCode"),
        rt.ui_context.get("storeId"),
    )
    return {
        "userName": rt.user.name,
        "title": rt.user.title,
        "role": rt.user.role,
        "assignedCountry": rt.user.assigned_country,
        "assignedStoreId": rt.user.assigned_store_id,
        "activeScopeLabel": scope.scope_label,
        "uiContext": rt.ui_context,
    }


@tool
def list_accessible_stores(config: RunnableConfig, country_code: str | None = None) -> dict[str, Any]:
    """List physical retail stores the user is authorized to inspect, optionally filtered by country_code (US, UK, DE, JP)."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, requested_country=country_code)
    if denied:
        return denied

    q = rt.db.query(Store)
    if scope.store_id:
        q = q.filter(Store.id == scope.store_id)
    elif scope.country_code:
        q = q.filter(Store.country_code == scope.country_code)

    stores = [
        {"id": s.id, "name": s.name, "country": s.country_code, "city": s.city, "format": s.format, "sqft": s.sqft}
        for s in q.order_by(Store.country_code, Store.name).all()
    ]
    return {"scope": scope.scope_label, "storeCount": len(stores), "stores": stores}


@tool
def get_revenue_and_kpi_summary(
    config: RunnableConfig,
    date_range: DateRangeKey = "30D",
    country_code: str | None = None,
    store_id: str | None = None,
) -> dict[str, Any]:
    """Get omnichannel gross sales, store vs online split, total orders, blended AOV, return rate, and period-over-period trends."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, country_code, store_id)
    if denied:
        return denied

    specs = [
        BatchedComponentSpec(
            componentId="exec-summary-strip",
            templateId="multi-metric",
            fieldNames=[
                "grossRevenue", "grossRevenueTrend",
                "totalOrders", "totalOrdersTrend",
                "blendedAov", "blendedAovTrend",
                "returnRate", "returnRateTrend",
            ],
        ),
        BatchedComponentSpec(
            componentId="exec-channel-share",
            templateId="donut-chart",
            fieldNames=["channelDonut"],
        ),
        BatchedComponentSpec(
            componentId="exec-store-vs-online",
            templateId="comparison-metric",
            fieldNames=["storeAov", "onlineAov", "aovDiff"],
        ),
    ]
    data = compute_executive_batch(rt.db, scope, date_range, specs)
    return {"scope": scope.scope_label, "dateRange": date_range, "metrics": data}


@tool
def compare_stores_performance(
    config: RunnableConfig,
    date_range: DateRangeKey = "30D",
    country_code: str | None = None,
    limit: int = 8,
) -> dict[str, Any]:
    """Compare and rank accessible stores by revenue, footfall, conversion rate, and checkout queue SLA."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, requested_country=country_code)
    if denied:
        return denied

    specs = [
        BatchedComponentSpec(
            componentId="country-store-table",
            templateId="data-table",
            fieldNames=["countryStoresTable"],
        ),
        BatchedComponentSpec(
            componentId="exec-top-stores",
            templateId="sparkline-list",
            fieldNames=["stores"],
        ),
    ]
    data = compute_executive_batch(rt.db, scope, date_range, specs)
    rows = data.get("country-store-table", {}).get("countryStoresTable", {}).get("rows", [])[:limit]
    return {"scope": scope.scope_label, "dateRange": date_range, "stores": rows}


@tool
def compare_countries_performance(config: RunnableConfig, date_range: DateRangeKey = "30D") -> dict[str, Any]:
    """Compare omnichannel performance across countries (US, UK, DE, JP). Available to executives (and single assigned country for country managers)."""
    rt = _get_runtime(config)
    if rt.user.role == "store_manager":
        return {
            "status": "RBAC_DENIED",
            "message": f"Access restricted: cross-country comparison is not available for role '{rt.user.title}'.",
        }

    countries_q = rt.db.query(Country)
    if rt.user.role == "country_manager" and rt.user.assigned_country:
        countries_q = countries_q.filter(Country.code == rt.user.assigned_country)

    results = []
    for c in countries_q.all():
        scope = resolve_effective_scope(rt.db, rt.user, requested_country=c.code)
        batch = compute_executive_batch(
            rt.db,
            scope,
            date_range,
            [BatchedComponentSpec(componentId="exec-summary-strip", templateId="multi-metric", fieldNames=["grossRevenue", "grossRevenueTrend", "totalOrders", "blendedAov"])],
        )
        strip = batch.get("exec-summary-strip", {})
        results.append({
            "countryCode": c.code,
            "countryName": c.name,
            "grossRevenue": strip.get("grossRevenue"),
            "trend": strip.get("grossRevenueTrend"),
            "orders": strip.get("totalOrders"),
            "blendedAov": strip.get("blendedAov"),
        })
    return {"dateRange": date_range, "countries": results}


@tool
def get_revenue_timeseries(
    config: RunnableConfig,
    date_range: DateRangeKey = "30D",
    country_code: str | None = None,
    store_id: str | None = None,
) -> dict[str, Any]:
    """Get bucketed in-store vs online revenue time-series points over the requested date range."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, country_code, store_id)
    if denied:
        return denied

    batch = compute_executive_batch(
        rt.db,
        scope,
        date_range,
        [BatchedComponentSpec(componentId="exec-revenue-trend", templateId="line-area-chart", fieldNames=["total7d", "total7dTrend", "revenueSeries"])],
    )
    return {"scope": scope.scope_label, "dateRange": date_range, "trend": batch.get("exec-revenue-trend", {})}


@tool
def get_footfall_and_queue_metrics(
    config: RunnableConfig,
    date_range: DateRangeKey = "30D",
    country_code: str | None = None,
    store_id: str | None = None,
) -> dict[str, Any]:
    """Get store visitor footfall, zone dwell time, checkout queue SLA (<2 min), and weekday x hour traffic heatmap."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, country_code, store_id)
    if denied:
        return denied

    specs = [
        BatchedComponentSpec(componentId="store-footfall-kpi", templateId="kpi-metric", fieldNames=["footfall", "footfallTrend"]),
        BatchedComponentSpec(componentId="store-queue-sla", templateId="radial-gauge", fieldNames=["queueSla", "note"]),
        BatchedComponentSpec(componentId="store-dwell-kpi", templateId="kpi-metric", fieldNames=["dwell", "dwellTrend"]),
        BatchedComponentSpec(componentId="store-footfall-heatmap", templateId="heatmap", fieldNames=["heatmap"]),
    ]
    data = compute_stores_batch(rt.db, scope, date_range, specs)
    return {"scope": scope.scope_label, "dateRange": date_range, "telemetry": data}


@tool
def get_sensor_and_hardware_health(
    config: RunnableConfig,
    country_code: str | None = None,
    store_id: str | None = None,
) -> dict[str, Any]:
    """Check uptime, latency, and degraded status for Edge Vision Cameras, POS Terminals, Smart Shelf RFID Readers, and BLE Beacons."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, country_code, store_id)
    if denied:
        return denied

    data = compute_stores_batch(
        rt.db,
        scope,
        "30D",
        [BatchedComponentSpec(componentId="store-sensor-health", templateId="system-health", fieldNames=["sensors"])],
    )
    return {"scope": scope.scope_label, "services": data.get("store-sensor-health", {}).get("sensors", {}).get("services", [])}


@tool
def get_ecommerce_funnel_and_cohorts(
    config: RunnableConfig,
    date_range: DateRangeKey = "30D",
    country_code: str | None = None,
) -> dict[str, Any]:
    """Get digital shopper checkout funnel steps, acquisition channel share, and monthly buyer retention cohorts (not available to store_manager)."""
    rt = _get_runtime(config)
    if rt.user.role == "store_manager":
        return {
            "status": "RBAC_DENIED",
            "message": f"Access restricted: corporate e-commerce funnel analytics are outside scope for '{rt.user.title}'.",
        }
    scope, denied = _validate_scope_request(rt, requested_country=country_code)
    if denied:
        return denied

    specs = [
        BatchedComponentSpec(componentId="ecom-funnel", templateId="funnel", fieldNames=["funnel"]),
        BatchedComponentSpec(componentId="ecom-referrers", templateId="ranked-breakdown", fieldNames=["referrers"]),
        BatchedComponentSpec(componentId="ecom-channel-bars", templateId="bar-chart", fieldNames=["channelBars"]),
    ]
    data = compute_ecommerce_batch(rt.db, scope, date_range, specs)
    return {"scope": scope.scope_label, "dateRange": date_range, "ecommerce": data}


@tool
def get_warehouse_sla_and_throughput(
    config: RunnableConfig,
    date_range: DateRangeKey = "30D",
    country_code: str | None = None,
) -> dict[str, Any]:
    """Get regional warehouse fulfillment SLA % and parcel volume by shipping tier (Same-Day, Next-Day, Standard)."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, requested_country=country_code)
    if denied:
        return denied

    specs = [
        BatchedComponentSpec(componentId="wh-fulfillment-sla", templateId="progress-goal", fieldNames=["sla", "note"]),
        BatchedComponentSpec(componentId="wh-region-bars", templateId="bar-chart", fieldNames=["regionShipments"]),
    ]
    data = compute_warehouse_batch(rt.db, scope, date_range, specs)
    return {"scope": scope.scope_label, "dateRange": date_range, "warehouse": data}


@tool
def get_sku_stockout_risks(
    config: RunnableConfig,
    country_code: str | None = None,
    risk_level: str | None = None,
) -> dict[str, Any]:
    """List SKU inventory levels, days of cover remaining, and stockout risk status (Critical, Low, Healthy) across permitted warehouses."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, requested_country=country_code)
    if denied:
        return denied

    data = compute_warehouse_batch(
        rt.db,
        scope,
        "30D",
        [BatchedComponentSpec(componentId="wh-sku-table", templateId="data-table", fieldNames=["skuTable"])],
    )
    rows = data.get("wh-sku-table", {}).get("skuTable", {}).get("rows", [])
    if risk_level:
        rows = [r for r in rows if r["status"]["label"].lower() == risk_level.strip().lower()]
    return {"scope": scope.scope_label, "skuCount": len(rows), "skus": rows}


@tool
def get_operational_events_and_insights(
    config: RunnableConfig,
    country_code: str | None = None,
    store_id: str | None = None,
) -> dict[str, Any]:
    """Retrieve recent operational events and pre-computed AI anomalies/recommendations inside the user's RBAC scope."""
    rt = _get_runtime(config)
    scope, denied = _validate_scope_request(rt, country_code, store_id)
    if denied:
        return denied

    evt_q = rt.db.query(OperationalEvent)
    if scope.store_id:
        evt_q = evt_q.filter((OperationalEvent.store_id == scope.store_id) | (OperationalEvent.store_id.is_(None)))
    elif scope.country_code:
        evt_q = evt_q.filter((OperationalEvent.country_code == scope.country_code) | (OperationalEvent.country_code.is_(None)))

    ins_q = rt.db.query(AiInsight)
    if scope.store_id:
        ins_q = ins_q.filter((AiInsight.store_id == scope.store_id) | (AiInsight.country_code == scope.country_code))
    elif scope.country_code:
        ins_q = ins_q.filter((AiInsight.country_code == scope.country_code) | (AiInsight.scope_role == "executive"))

    return {
        "scope": scope.scope_label,
        "events": [
            {"actor": e.actor, "action": e.action, "target": e.target, "time": e.timestamp_label, "tone": e.tone}
            for e in evt_q.all()
        ],
        "insights": [
            {"severity": i.severity, "headline": i.headline, "description": i.description, "impact": i.metric_impact}
            for i in ins_q.all()
        ],
    }


@tool
def search_app_documentation(config: RunnableConfig, query: str) -> dict[str, Any]:
    """Search SmartDash documentation (features, RBAC rules, timeline filter, card templates, and current page layout) to answer app usage questions."""
    rt = _get_runtime(config)
    docs_dir = Path(__file__).resolve().parent.parent.parent.parent / "docs"
    keywords = [w.lower() for w in query.split() if len(w) > 2]

    snippets: list[dict[str, str]] = []
    for fname in ("case-study.md", "architecture.md", "demo.md", "visual-guide.md"):
        fpath = docs_dir / fname
        if not fpath.is_file():
            continue
        text = fpath.read_text(encoding="utf-8")
        sections = [s.strip() for s in text.split("\n## ") if s.strip()]
        for sec in sections:
            lower = sec.lower()
            score = sum(1 for kw in keywords if kw in lower)
            if score > 0:
                snippets.append({"source": f"docs/{fname}", "score": str(score), "content": sec[:900]})

    snippets.sort(key=lambda s: int(s["score"]), reverse=True)

    # Include active page template card titles for grounded UI explanations
    page_slug = rt.ui_context.get("pageId")
    page_cards: list[str] = []
    if page_slug:
        tpl = (
            rt.db.query(PageTemplate)
            .filter(PageTemplate.role == rt.user.role, PageTemplate.slug == page_slug)
            .first()
        )
        if tpl:
            page_cards = [
                f"{c.get('title')} ({c.get('templateId')})"
                for c in tpl.page_json.get("components", {}).values()
            ]

    return {
        "activePage": page_slug,
        "activePageCards": page_cards,
        "matchedDocs": snippets[:4],
    }


@tool
def draft_inter_hub_transfer(
    config: RunnableConfig,
    sku: str,
    from_warehouse_id: str,
    to_warehouse_id: str,
    quantity: int,
    rationale: str = "AI replenishment proposal to prevent stockout",
) -> dict[str, Any]:
    """
    Create a Human-in-the-Loop (HITL) inter-hub SKU transfer proposal requiring explicit user approval before mutating inventory.
    Available to executive and country_manager roles only.
    """
    rt = _get_runtime(config)
    if rt.user.role == "store_manager":
        return {
            "status": "RBAC_DENIED",
            "message": "Store Managers cannot initiate inter-hub warehouse transfers. Escalate to your Country Director.",
        }

    sku_obj = rt.db.get(Sku, sku.upper())
    src_wh = rt.db.get(Warehouse, from_warehouse_id)
    dst_wh = rt.db.get(Warehouse, to_warehouse_id)
    if not sku_obj or not src_wh or not dst_wh:
        available_whs = [w.id for w in rt.db.query(Warehouse).all()]
        available_skus = [s.sku for s in rt.db.query(Sku).all()]
        return {
            "status": "INVALID_ARGUMENTS",
            "message": f"Invalid SKU or warehouse ID. Valid SKUs: {available_skus}. Valid warehouses: {available_whs}.",
        }

    if rt.user.role == "country_manager" and dst_wh.country_code != rt.user.assigned_country:
        return {
            "status": "RBAC_DENIED",
            "message": f"Country Managers can only propose inbound transfers to hubs inside {rt.user.assigned_country}.",
        }

    if quantity <= 0 or quantity > 5000:
        return {"status": "INVALID_ARGUMENTS", "message": "Transfer quantity must be between 1 and 5,000 units."}

    src_inv = (
        rt.db.query(WarehouseSkuInventory)
        .filter(WarehouseSkuInventory.warehouse_id == src_wh.id, WarehouseSkuInventory.sku == sku_obj.sku)
        .first()
    )
    if src_inv and src_inv.on_hand < quantity:
        return {
            "status": "INSUFFICIENT_STOCK",
            "message": f"{src_wh.name} only has {src_inv.on_hand} units of {sku_obj.sku} on hand.",
        }

    proposal_id = f"trf-{uuid.uuid4().hex[:8]}"
    proposal = TransferProposal(
        id=proposal_id,
        requested_by_user_id=rt.user.id,
        sku=sku_obj.sku,
        from_warehouse_id=src_wh.id,
        to_warehouse_id=dst_wh.id,
        quantity=quantity,
        rationale=rationale,
        status="pending",
    )
    rt.db.add(proposal)
    rt.db.commit()

    return {
        "status": "PENDING_APPROVAL",
        "hitlProposal": {
            "proposalId": proposal_id,
            "type": "inventory_transfer",
            "status": "pending",
            "sku": sku_obj.sku,
            "productName": sku_obj.name,
            "fromWarehouse": src_wh.name,
            "toWarehouse": dst_wh.name,
            "quantity": quantity,
            "rationale": rationale,
        },
        "message": (
            f"Drafted HITL transfer proposal {proposal_id}: move {quantity} units of {sku_obj.sku} "
            f"({sku_obj.name}) from {src_wh.name} to {dst_wh.name}. Awaiting user approval."
        ),
    }


REVENUE_TOOLS = [
    get_user_scope_and_context,
    list_accessible_stores,
    get_revenue_and_kpi_summary,
    compare_stores_performance,
    compare_countries_performance,
    get_revenue_timeseries,
    get_operational_events_and_insights,
]

OPS_TOOLS = [
    get_user_scope_and_context,
    list_accessible_stores,
    get_footfall_and_queue_metrics,
    get_sensor_and_hardware_health,
    get_ecommerce_funnel_and_cohorts,
    get_warehouse_sla_and_throughput,
    get_sku_stockout_risks,
    get_operational_events_and_insights,
    draft_inter_hub_transfer,
]

DOC_TOOLS = [
    get_user_scope_and_context,
    search_app_documentation,
]
