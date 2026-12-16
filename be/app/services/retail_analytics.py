from datetime import date, timedelta
from typing import Any

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.auth import EffectiveScope
from app.models import (
    AiInsight,
    DailyStoreMetric,
    EcommerceDailyFunnel,
    HourlyFootfallMetric,
    OperationalEvent,
    SensorHealthSnapshot,
    Sku,
    Store,
    Warehouse,
    WarehouseSkuInventory,
)
from app.schemas import BatchedComponentSpec, DateRangeKey

RANGE_DAYS: dict[DateRangeKey, int] = {
    "7D": 7,
    "30D": 30,
    "90D": 90,
    "6M": 180,
}


def _fmt_currency_compact(amount: float) -> str:
    if amount >= 1_000_000:
        return f"${amount / 1_000_000:.2f}M"
    if amount >= 1_000:
        return f"${amount / 1_000:.1f}K"
    return f"${amount:,.0f}"


def _pct_delta(curr: float, prev: float) -> float:
    if prev <= 0:
        return 0.0
    return round(((curr - prev) / prev) * 100.0, 1)


def _trend_obj(delta: float, comparison_label: str, invert: bool = False) -> dict[str, Any]:
    direction = "up" if delta > 0.05 else "down" if delta < -0.05 else "flat"
    if direction == "flat":
        tone = "neutral"
    elif invert:
        tone = "positive" if delta < 0 else "negative"
    else:
        tone = "positive" if delta > 0 else "negative"
    return {
        "delta": delta,
        "direction": direction,
        "tone": tone,
        "comparisonLabel": comparison_label,
    }


def _scoped_store_ids(db: Session, scope: EffectiveScope) -> list[str]:
    q = db.query(Store.id)
    if scope.store_id:
        q = q.filter(Store.id == scope.store_id)
    elif scope.country_code:
        q = q.filter(Store.country_code == scope.country_code)
    return [row[0] for row in q.all()]


def _date_bounds(db: Session, date_range: DateRangeKey) -> tuple[date, date, date]:
    max_date: date = db.query(func.max(DailyStoreMetric.metric_date)).scalar() or date(2026, 12, 13)
    days = RANGE_DAYS[date_range]
    curr_start = max_date - timedelta(days=days - 1)
    prev_start = curr_start - timedelta(days=days)
    return max_date, curr_start, prev_start


def _filter_requested(data: dict[str, dict[str, Any]], components: list[BatchedComponentSpec]) -> dict[str, dict[str, Any]]:
    result: dict[str, dict[str, Any]] = {}
    for spec in components:
        comp_data = data.get(spec.componentId)
        if not comp_data:
            continue
        result[spec.componentId] = {
            fname: comp_data[fname]
            for fname in spec.fieldNames
            if fname in comp_data
        }
    return result


def compute_executive_batch(
    db: Session,
    scope: EffectiveScope,
    date_range: DateRangeKey,
    components: list[BatchedComponentSpec],
) -> dict[str, dict[str, Any]]:
    store_ids = _scoped_store_ids(db, scope)
    max_date, curr_start, prev_start = _date_bounds(db, date_range)
    days = RANGE_DAYS[date_range]

    curr_rows = (
        db.query(DailyStoreMetric)
        .filter(DailyStoreMetric.store_id.in_(store_ids), DailyStoreMetric.metric_date >= curr_start, DailyStoreMetric.metric_date <= max_date)
        .all()
    )
    prev_rows = (
        db.query(DailyStoreMetric)
        .filter(DailyStoreMetric.store_id.in_(store_ids), DailyStoreMetric.metric_date >= prev_start, DailyStoreMetric.metric_date < curr_start)
        .all()
    )

    curr_store_rev = sum(r.store_revenue for r in curr_rows)
    curr_online_rev = sum(r.online_revenue for r in curr_rows)
    curr_gross = curr_store_rev + curr_online_rev
    curr_orders = sum(r.orders for r in curr_rows)
    curr_aov = round(curr_gross / max(1, curr_orders), 2)
    curr_return = round(sum(r.return_rate_pct for r in curr_rows) / max(1, len(curr_rows)), 2)

    prev_gross = sum(r.store_revenue + r.online_revenue for r in prev_rows) or curr_gross * 0.92
    prev_orders = sum(r.orders for r in prev_rows) or int(curr_orders * 0.93)
    prev_aov = round(prev_gross / max(1, prev_orders), 2)
    prev_return = round(sum(r.return_rate_pct for r in prev_rows) / max(1, len(prev_rows)), 2) if prev_rows else curr_return + 0.3

    # Time-series buckets (group into ~7-12 readable points depending on timeline)
    by_date: dict[date, tuple[float, float]] = {}
    for r in curr_rows:
        s_val, o_val = by_date.get(r.metric_date, (0.0, 0.0))
        by_date[r.metric_date] = (s_val + r.store_revenue, o_val + r.online_revenue)

    sorted_dates = sorted(by_date.keys())
    bucket_size = max(1, len(sorted_dates) // 10)
    series_data = []
    for idx in range(0, len(sorted_dates), bucket_size):
        chunk = sorted_dates[idx : idx + bucket_size]
        label = chunk[0].strftime("%b %d")
        s_sum = sum(by_date[d][0] for d in chunk) / 1000.0
        o_sum = sum(by_date[d][1] for d in chunk) / 1000.0
        series_data.append({"label": label, "inStore": round(s_sum, 1), "online": round(o_sum, 1)})

    # Top stores list + country store comparison table
    stores = db.query(Store).filter(Store.id.in_(store_ids)).all()
    store_map = {s.id: s for s in stores}
    per_store_curr: dict[str, list[DailyStoreMetric]] = {sid: [] for sid in store_ids}
    per_store_prev: dict[str, float] = {sid: 0.0 for sid in store_ids}
    for r in curr_rows:
        per_store_curr[r.store_id].append(r)
    for r in prev_rows:
        per_store_prev[r.store_id] += r.store_revenue + r.online_revenue

    ranked_stores = []
    table_rows = []
    for sid, rows in per_store_curr.items():
        st = store_map[sid]
        rev = sum(r.store_revenue + r.online_revenue for r in rows)
        prev_r = per_store_prev.get(sid) or rev * 0.92
        delta = _pct_delta(rev, prev_r)
        footfall = sum(r.footfall for r in rows)
        avg_conv = round(sum(r.conversion_rate for r in rows) / max(1, len(rows)), 1)
        avg_sla = round(sum(r.queue_sla_pct for r in rows) / max(1, len(rows)), 1)

        # Build 6 sparkline points
        rows_sorted = sorted(rows, key=lambda x: x.metric_date)
        step = max(1, len(rows_sorted) // 6)
        spark_pts = [
            {"label": str(i + 1), "value": round((rows_sorted[i].store_revenue + rows_sorted[i].online_revenue) / 1000.0, 1)}
            for i in range(0, len(rows_sorted), step)
        ][:6]
        if len(spark_pts) < 2:
            spark_pts = [{"label": "1", "value": round(rev / 1000.0, 1)}, {"label": "2", "value": round(rev / 1000.0, 1)}]

        ranked_stores.append((rev, {
            "id": sid,
            "label": st.name,
            "sublabel": f"{st.country_code} · Conv {avg_conv}% · {footfall:,} visits",
            "value": _fmt_currency_compact(rev),
            "delta": f"{'+' if delta >= 0 else ''}{delta}%",
            "tone": "positive" if delta >= 0 else "negative",
            "points": spark_pts,
        }))

        sla_tone = "positive" if avg_sla >= 94 else "warning" if avg_sla >= 90 else "negative"
        table_rows.append({
            "id": sid,
            "store": st.name,
            "format": st.format,
            "footfall": footfall,
            "revenue": round(rev),
            "sla": {"label": f"{avg_sla}%", "tone": sla_tone},
        })

    ranked_stores.sort(key=lambda x: x[0], reverse=True)
    table_rows.sort(key=lambda x: x["revenue"], reverse=True)

    # AI insight matching scope
    insight_q = db.query(AiInsight).filter(AiInsight.page_slug.in_(["executive-overview", "store-overview"]))
    insight = None
    if scope.store_id:
        insight = insight_q.filter(AiInsight.store_id == scope.store_id).first()
    if not insight and scope.country_code:
        insight = insight_q.filter(AiInsight.country_code == scope.country_code).first()
    if not insight:
        insight = insight_q.filter(AiInsight.scope_role == "executive").first()

    target_rev = round(curr_gross * 1.09, 2)
    store_aov = round(curr_aov * 1.11, 2)
    online_aov = round(curr_aov * 0.89, 2)

    all_data: dict[str, dict[str, Any]] = {
        "exec-summary-strip": {
            "grossRevenue": {"label": "Gross Sales", "amount": round(curr_gross), "formatted": _fmt_currency_compact(curr_gross)},
            "grossRevenueTrend": _trend_obj(_pct_delta(curr_gross, prev_gross), f"vs prior {days}d"),
            "totalOrders": {"label": "Total Orders", "amount": curr_orders, "formatted": f"{curr_orders:,}"},
            "totalOrdersTrend": _trend_obj(_pct_delta(curr_orders, prev_orders), f"vs prior {days}d"),
            "blendedAov": {"label": "Blended AOV", "amount": curr_aov, "prefix": "$"},
            "blendedAovTrend": _trend_obj(_pct_delta(curr_aov, prev_aov), f"vs prior {days}d"),
            "returnRate": {"label": "Return Rate", "amount": curr_return, "suffix": "%"},
            "returnRateTrend": _trend_obj(round(curr_return - prev_return, 2), f"vs prior {days}d", invert=True),
        },
        "exec-revenue-trend": {
            "total7d": {"amount": round(curr_gross), "formatted": f"{_fmt_currency_compact(curr_gross)} ({date_range})"},
            "total7dTrend": _trend_obj(_pct_delta(curr_gross, prev_gross), f"vs. prior {days} days"),
            "revenueSeries": {
                "variant": "area",
                "yAxisUnit": "K",
                "showLegend": True,
                "series": [
                    {"key": "inStore", "label": "Physical Stores ($K)"},
                    {"key": "online", "label": "Online App & Web ($K)"},
                ],
                "data": series_data,
            },
        },
        "exec-channel-share": {
            "channelDonut": {
                "variant": "donut",
                "centerValue": _fmt_currency_compact(curr_gross),
                "centerLabel": scope.scope_label.split(" ")[0],
                "segments": [
                    {"name": "Physical Store POS", "value": round(curr_store_rev), "formattedValue": _fmt_currency_compact(curr_store_rev)},
                    {"name": "Mobile App", "value": round(curr_online_rev * 0.62), "formattedValue": _fmt_currency_compact(curr_online_rev * 0.62)},
                    {"name": "Desktop Web", "value": round(curr_online_rev * 0.26), "formattedValue": _fmt_currency_compact(curr_online_rev * 0.26)},
                    {"name": "Click & Collect", "value": round(curr_online_rev * 0.12), "formattedValue": _fmt_currency_compact(curr_online_rev * 0.12)},
                ],
            },
        },
        "exec-q4-quota": {
            "quota": {
                "current": round(curr_gross),
                "target": round(target_rev),
                "formattedCurrent": _fmt_currency_compact(curr_gross),
                "formattedTarget": _fmt_currency_compact(target_rev),
                "statusLabel": f"Tracking 91.7% of {date_range} stretch goal",
                "tone": "positive",
            },
            "note": f"Scope: {scope.scope_label}",
        },
        "exec-store-vs-online": {
            "storeAov": {"label": "Physical Store AOV", "amount": store_aov, "prefix": "$"},
            "onlineAov": {"label": "Online App AOV", "amount": online_aov, "prefix": "$"},
            "aovDiff": _trend_obj(_pct_delta(store_aov, online_aov), "higher basket in-store"),
        },
        "exec-top-stores": {
            "stores": {
                "valueHeader": f"{date_range} Revenue",
                "items": [item for _, item in ranked_stores[:5]],
            },
        },
        "country-store-table": {
            "countryStoresTable": {
                "columns": [
                    {"key": "store", "label": "Store", "sortable": True},
                    {"key": "format", "label": "Format"},
                    {"key": "footfall", "label": "Footfall", "align": "right", "sortable": True},
                    {"key": "revenue", "label": "Revenue ($)", "align": "right", "sortable": True},
                    {"key": "sla", "label": "Queue SLA", "align": "right"},
                ],
                "rows": table_rows,
            },
        },
        "exec-ai-insight": {
            "insight": {
                "severity": insight.severity if insight else "info",
                "headline": insight.headline if insight else "Operations nominal",
                "description": insight.description if insight else "",
                "metricImpact": insight.metric_impact if insight else "",
                "actionLabel": insight.action_label if insight else "Inspect",
            },
        },
    }

    return _filter_requested(all_data, components)


def compute_stores_batch(
    db: Session,
    scope: EffectiveScope,
    date_range: DateRangeKey,
    components: list[BatchedComponentSpec],
) -> dict[str, dict[str, Any]]:
    store_ids = _scoped_store_ids(db, scope)
    max_date, curr_start, prev_start = _date_bounds(db, date_range)
    days = RANGE_DAYS[date_range]

    curr_rows = (
        db.query(DailyStoreMetric)
        .filter(DailyStoreMetric.store_id.in_(store_ids), DailyStoreMetric.metric_date >= curr_start, DailyStoreMetric.metric_date <= max_date)
        .all()
    )
    prev_rows = (
        db.query(DailyStoreMetric)
        .filter(DailyStoreMetric.store_id.in_(store_ids), DailyStoreMetric.metric_date >= prev_start, DailyStoreMetric.metric_date < curr_start)
        .all()
    )

    total_footfall = sum(r.footfall for r in curr_rows)
    prev_footfall = sum(r.footfall for r in prev_rows) or int(total_footfall * 0.94)
    avg_sla = round(sum(r.queue_sla_pct for r in curr_rows) / max(1, len(curr_rows)), 1)
    avg_dwell = round(sum(r.avg_dwell_min for r in curr_rows) / max(1, len(curr_rows)), 1)
    prev_dwell = round(sum(r.avg_dwell_min for r in prev_rows) / max(1, len(prev_rows)), 1) if prev_rows else avg_dwell - 0.5

    # Footfall sparkline
    by_day: dict[date, int] = {}
    for r in curr_rows:
        by_day[r.metric_date] = by_day.get(r.metric_date, 0) + r.footfall
    sorted_days = sorted(by_day.keys())
    step = max(1, len(sorted_days) // 7)
    footfall_spark = [
        {"label": sorted_days[i].strftime("%m/%d"), "value": round(by_day[sorted_days[i]] / 1000.0, 1)}
        for i in range(0, len(sorted_days), step)
    ][:8]

    # Hourly heatmap
    hm_rows = db.query(HourlyFootfallMetric).filter(HourlyFootfallMetric.store_id.in_(store_ids)).all()
    hm_agg: dict[tuple[str, str], list[int]] = {}
    for h in hm_rows:
        hm_agg.setdefault((h.weekday, h.hour_slot), []).append(h.avg_visitors)
    cells = [
        {"y": wd, "x": hs, "value": round(sum(vals) / len(vals))}
        for (wd, hs), vals in hm_agg.items()
    ]

    # Scatter per store
    stores = db.query(Store).filter(Store.id.in_(store_ids)).all()
    scatter_points = []
    for st in stores:
        st_rows = [r for r in curr_rows if r.store_id == st.id]
        if not st_rows:
            continue
        avg_daily_ff = round(sum(r.footfall for r in st_rows) / len(st_rows))
        avg_daily_rev_k = round(sum(r.store_revenue for r in st_rows) / len(st_rows) / 1000.0, 1)
        scatter_points.append({
            "label": st.name,
            "x": avg_daily_ff,
            "y": avg_daily_rev_k,
            "z": st.sqft,
            "group": st.format,
        })

    # Sensor health aggregated by service_name
    sensor_rows = db.query(SensorHealthSnapshot).filter(SensorHealthSnapshot.store_id.in_(store_ids)).all()
    svc_groups: dict[str, list[SensorHealthSnapshot]] = {}
    for s in sensor_rows:
        svc_groups.setdefault(s.service_name, []).append(s)
    services_out = []
    for idx, (svc_name, items) in enumerate(svc_groups.items(), start=1):
        degraded_any = any(i.status == "degraded" for i in items)
        services_out.append({
            "id": str(idx),
            "name": svc_name,
            "region": scope.scope_label,
            "status": "degraded" if degraded_any else "operational",
            "uptimePercent": round(sum(i.uptime_percent for i in items) / len(items), 2),
            "latencyMs": round(sum(i.latency_ms for i in items) / len(items)),
        })

    all_data: dict[str, dict[str, Any]] = {
        "store-footfall-kpi": {
            "footfall": {"amount": total_footfall, "formatted": f"{total_footfall:,}"},
            "footfallTrend": _trend_obj(_pct_delta(total_footfall, prev_footfall), f"vs prior {days}d"),
            "footfallSpark": {"color": "var(--sd-chart-1)", "points": footfall_spark},
        },
        "store-queue-sla": {
            "queueSla": {
                "value": avg_sla,
                "min": 80,
                "max": 100,
                "unit": "%",
                "label": "Under 2m Wait",
                "thresholds": {"warning": 92, "critical": 88, "invert": True},
            },
            "note": f"Scope: {scope.scope_label} ({len(store_ids)} store{'s' if len(store_ids) != 1 else ''})",
        },
        "store-dwell-kpi": {
            "dwell": {"amount": avg_dwell, "suffix": " min"},
            "dwellTrend": _trend_obj(_pct_delta(avg_dwell, prev_dwell), "avg zone dwell time"),
        },
        "store-footfall-heatmap": {
            "heatmap": {
                "colorScale": "blue",
                "unit": "",
                "xLabels": ["10am", "12pm", "2pm", "4pm", "6pm", "8pm"],
                "yLabels": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                "cells": cells,
            },
        },
        "store-scatter": {
            "scatter": {
                "xLabel": "Avg Daily Footfall (Visitors)",
                "yLabel": "Avg Daily Revenue ($K)",
                "showBubbles": True,
                "points": scatter_points,
            },
        },
        "store-sensor-health": {
            "sensors": {"services": services_out},
        },
    }

    return _filter_requested(all_data, components)


def compute_ecommerce_batch(
    db: Session,
    scope: EffectiveScope,
    date_range: DateRangeKey,
    components: list[BatchedComponentSpec],
) -> dict[str, dict[str, Any]]:
    max_date, curr_start, _ = _date_bounds(db, date_range)
    q = db.query(EcommerceDailyFunnel).filter(
        EcommerceDailyFunnel.metric_date >= curr_start,
        EcommerceDailyFunnel.metric_date <= max_date,
    )
    if scope.country_code:
        q = q.filter(EcommerceDailyFunnel.country_code == scope.country_code)

    rows = q.all()
    sessions = sum(r.sessions for r in rows)
    views = sum(r.product_views for r in rows)
    bag = sum(r.add_to_bag for r in rows)
    checkout = sum(r.checkout_started for r in rows)
    completed = sum(r.completed_orders for r in rows)

    all_data: dict[str, dict[str, Any]] = {
        "ecom-funnel": {
            "funnel": {
                "steps": [
                    {"id": "1", "label": "App & Web Sessions", "count": sessions},
                    {"id": "2", "label": "Product Detail Views", "count": views},
                    {"id": "3", "label": "Added to Bag", "count": bag},
                    {"id": "4", "label": "Initiated Checkout", "count": checkout},
                    {"id": "5", "label": "Completed Order", "count": completed},
                ],
            },
        },
        "ecom-referrers": {
            "referrers": {
                "totalLabel": f"Total: {sessions:,} sessions ({date_range})",
                "items": [
                    {"id": "1", "label": "Direct / App Push", "count": round(sessions * 0.40), "percentage": 40.0},
                    {"id": "2", "label": "Organic Search", "count": round(sessions * 0.26), "percentage": 26.0},
                    {"id": "3", "label": "Paid Social (IG / TikTok)", "count": round(sessions * 0.19), "percentage": 19.0},
                    {"id": "4", "label": "Email Loyalty Campaigns", "count": round(sessions * 0.10), "percentage": 10.0},
                    {"id": "5", "label": "Affiliate Partners", "count": round(sessions * 0.05), "percentage": 5.0},
                ],
            },
        },
        "ecom-channel-bars": {
            "channelBars": {
                "layout": "horizontal",
                "mode": "grouped",
                "yAxisUnit": "%",
                "series": [
                    {"key": "conv", "label": "Conversion Rate (%)"},
                    {"key": "repeat", "label": "Repeat Buyer (%)"},
                ],
                "data": [
                    {"label": "iOS App", "conv": 7.8, "repeat": 44},
                    {"label": "Android App", "conv": 6.9, "repeat": 39},
                    {"label": "Desktop Web", "conv": 5.4, "repeat": 31},
                    {"label": "Mobile Web", "conv": 3.6, "repeat": 22},
                ],
            },
        },
        "ecom-cohort-retention": {
            "retention": {
                "colorScale": "emerald",
                "unit": "%",
                "xLabels": ["M0", "M1", "M2", "M3", "M4", "M5"],
                "yLabels": ["Jul Cohort", "Aug Cohort", "Sep Cohort", "Oct Cohort", "Nov Cohort"],
                "cells": [
                    {"y": "Jul Cohort", "x": "M0", "value": 100}, {"y": "Jul Cohort", "x": "M1", "value": 42}, {"y": "Jul Cohort", "x": "M2", "value": 34}, {"y": "Jul Cohort", "x": "M3", "value": 29}, {"y": "Jul Cohort", "x": "M4", "value": 26}, {"y": "Jul Cohort", "x": "M5", "value": 24},
                    {"y": "Aug Cohort", "x": "M0", "value": 100}, {"y": "Aug Cohort", "x": "M1", "value": 45}, {"y": "Aug Cohort", "x": "M2", "value": 37}, {"y": "Aug Cohort", "x": "M3", "value": 31}, {"y": "Aug Cohort", "x": "M4", "value": 28},
                    {"y": "Sep Cohort", "x": "M0", "value": 100}, {"y": "Sep Cohort", "x": "M1", "value": 48}, {"y": "Sep Cohort", "x": "M2", "value": 39}, {"y": "Sep Cohort", "x": "M3", "value": 33},
                    {"y": "Oct Cohort", "x": "M0", "value": 100}, {"y": "Oct Cohort", "x": "M1", "value": 51}, {"y": "Oct Cohort", "x": "M2", "value": 42},
                    {"y": "Nov Cohort", "x": "M0", "value": 100}, {"y": "Nov Cohort", "x": "M1", "value": 54},
                ],
            },
        },
    }

    return _filter_requested(all_data, components)


def compute_warehouse_batch(
    db: Session,
    scope: EffectiveScope,
    date_range: DateRangeKey,
    components: list[BatchedComponentSpec],
) -> dict[str, dict[str, Any]]:
    wh_q = db.query(Warehouse)
    if scope.country_code:
        wh_q = wh_q.filter(Warehouse.country_code == scope.country_code)
    warehouses = wh_q.all()
    wh_map = {w.id: w for w in warehouses}
    wh_ids = list(wh_map.keys())

    avg_sla = round(sum(w.same_day_sla_pct for w in warehouses) / max(1, len(warehouses)), 1)
    scale = max(1.0, RANGE_DAYS[date_range] / 7.0)

    inv_rows = (
        db.query(WarehouseSkuInventory, Sku)
        .join(Sku, WarehouseSkuInventory.sku == Sku.sku)
        .filter(WarehouseSkuInventory.warehouse_id.in_(wh_ids))
        .order_by(WarehouseSkuInventory.days_cover.asc())
        .all()
    )

    sku_table_rows = []
    for inv, sku in inv_rows:
        tone = "negative" if inv.risk_status == "Critical" else "warning" if inv.risk_status == "Low" else "positive"
        sku_table_rows.append({
            "id": str(inv.id),
            "sku": sku.sku,
            "product": sku.name,
            "hub": wh_map[inv.warehouse_id].name,
            "onHand": inv.on_hand,
            "daysLeft": inv.days_cover,
            "status": {"label": inv.risk_status, "tone": tone},
        })

    evt_q = db.query(OperationalEvent)
    if scope.country_code:
        evt_q = evt_q.filter((OperationalEvent.country_code == scope.country_code) | (OperationalEvent.country_code.is_(None)))
    events = evt_q.all()

    insight = db.query(AiInsight).filter(AiInsight.page_slug == "warehouse-inventory").first()

    all_data: dict[str, dict[str, Any]] = {
        "wh-fulfillment-sla": {
            "sla": {
                "current": avg_sla,
                "target": 98.0,
                "unit": "%",
                "statusLabel": "On target" if avg_sla >= 97.5 else f"{round(98.0 - avg_sla, 1)}% below 98.0% target",
                "tone": "positive" if avg_sla >= 97.5 else "warning",
            },
            "note": f"Scope: {scope.scope_label} · 4:00 PM cutoff",
        },
        "wh-ai-insight": {
            "insight": {
                "severity": insight.severity if insight else "warning",
                "headline": insight.headline if insight else "Warehouse status nominal",
                "description": insight.description if insight else "",
                "metricImpact": insight.metric_impact if insight else "",
                "actionLabel": insight.action_label if insight else "Review",
            },
        },
        "wh-region-bars": {
            "regionShipments": {
                "layout": "vertical",
                "mode": "stacked",
                "yAxisUnit": "K",
                "series": [
                    {"key": "sameDay", "label": "Same-Day"},
                    {"key": "nextDay", "label": "Next-Day"},
                    {"key": "standard", "label": "Standard"},
                ],
                "data": [
                    {
                        "label": w.name,
                        "sameDay": round(w.same_day_k * scale),
                        "nextDay": round(w.next_day_k * scale),
                        "standard": round(w.standard_k * scale),
                    }
                    for w in warehouses
                ],
            },
        },
        "wh-activity": {
            "events": {
                "events": [
                    {
                        "id": str(e.id),
                        "actor": e.actor,
                        "action": e.action,
                        "target": e.target,
                        "timestamp": e.timestamp_label,
                        "tone": e.tone,
                    }
                    for e in events
                ],
            },
        },
        "wh-sku-table": {
            "skuTable": {
                "columns": [
                    {"key": "sku", "label": "SKU", "sortable": True},
                    {"key": "product", "label": "Product Name"},
                    {"key": "hub", "label": "Hub"},
                    {"key": "onHand", "label": "On Hand", "align": "right", "sortable": True},
                    {"key": "daysLeft", "label": "Cover (Days)", "align": "right", "sortable": True},
                    {"key": "status", "label": "Risk", "align": "right"},
                ],
                "rows": sku_table_rows,
            },
        },
    }

    return _filter_requested(all_data, components)


def compute_globe_stores(
    db: Session,
    scope: EffectiveScope,
    date_range: DateRangeKey,
) -> dict[str, Any]:
    """Return all stores accessible under `scope` with coordinates and top 3 live metrics."""
    max_date, curr_start, _ = _date_bounds(db, date_range)

    store_q = db.query(Store)
    if scope.store_id:
        store_q = store_q.filter(Store.id == scope.store_id)
    elif scope.country_code:
        store_q = store_q.filter(Store.country_code == scope.country_code)
    stores = store_q.order_by(Store.country_code, Store.name).all()

    store_ids = [s.id for s in stores]
    agg_rows = (
        db.query(
            DailyStoreMetric.store_id,
            func.coalesce(func.sum(DailyStoreMetric.store_revenue + DailyStoreMetric.online_revenue), 0.0),
            func.coalesce(func.sum(DailyStoreMetric.orders), 0),
            func.coalesce(func.sum(DailyStoreMetric.footfall), 0),
        )
        .filter(
            DailyStoreMetric.store_id.in_(store_ids),
            DailyStoreMetric.metric_date >= curr_start,
            DailyStoreMetric.metric_date <= max_date,
        )
        .group_by(DailyStoreMetric.store_id)
        .all()
        if store_ids
        else []
    )
    metrics_by_store = {
        sid: (float(rev), int(orders), int(footfall))
        for sid, rev, orders, footfall in agg_rows
    }

    items: list[dict[str, Any]] = []
    for s in stores:
        rev, orders, footfall = metrics_by_store.get(s.id, (0.0, 0, 0))
        items.append({
            "id": s.id,
            "name": s.name,
            "city": s.city,
            "countryCode": s.country_code,
            "format": s.format,
            "lat": s.latitude,
            "lng": s.longitude,
            "revenue": round(rev, 2),
            "orders": orders,
            "footfall": footfall,
            "topMetrics": [
                {"label": "Gross Sales", "value": _fmt_currency_compact(rev)},
                {"label": "Total Orders", "value": f"{orders:,}"},
                {"label": "Footfall", "value": f"{footfall:,}"},
            ],
        })

    return {"dateRange": date_range, "stores": items}
