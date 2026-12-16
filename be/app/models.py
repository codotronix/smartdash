from datetime import UTC, date, datetime
from typing import Any

from sqlalchemy import JSON, Date, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Country(Base):
    __tablename__ = "countries"

    code: Mapped[str] = mapped_column(String(8), primary_key=True)
    name: Mapped[str] = mapped_column(String(64), nullable=False)
    currency: Mapped[str] = mapped_column(String(8), nullable=False, default="USD")
    region: Mapped[str] = mapped_column(String(32), nullable=False)


class Store(Base):
    __tablename__ = "stores"

    id: Mapped[str] = mapped_column(String(48), primary_key=True)
    country_code: Mapped[str] = mapped_column(ForeignKey("countries.code"), index=True)
    name: Mapped[str] = mapped_column(String(96), nullable=False)
    city: Mapped[str] = mapped_column(String(64), nullable=False)
    format: Mapped[str] = mapped_column(String(32), nullable=False)  # Flagship | Regional | Boutique
    sqft: Mapped[int] = mapped_column(Integer, nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    longitude: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)


class Warehouse(Base):
    __tablename__ = "warehouses"

    id: Mapped[str] = mapped_column(String(48), primary_key=True)
    country_code: Mapped[str] = mapped_column(ForeignKey("countries.code"), index=True)
    name: Mapped[str] = mapped_column(String(96), nullable=False)
    same_day_sla_pct: Mapped[float] = mapped_column(Float, nullable=False)
    same_day_k: Mapped[int] = mapped_column(Integer, nullable=False)
    next_day_k: Mapped[int] = mapped_column(Integer, nullable=False)
    standard_k: Mapped[int] = mapped_column(Integer, nullable=False)


class Sku(Base):
    __tablename__ = "skus"

    sku: Mapped[str] = mapped_column(String(32), primary_key=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    category: Mapped[str] = mapped_column(String(64), nullable=False)


class WarehouseSkuInventory(Base):
    __tablename__ = "warehouse_sku_inventory"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    warehouse_id: Mapped[str] = mapped_column(ForeignKey("warehouses.id"), index=True)
    sku: Mapped[str] = mapped_column(ForeignKey("skus.sku"), index=True)
    on_hand: Mapped[int] = mapped_column(Integer, nullable=False)
    days_cover: Mapped[float] = mapped_column(Float, nullable=False)
    risk_status: Mapped[str] = mapped_column(String(24), nullable=False)  # Critical | Low | Healthy


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(48), primary_key=True)
    email: Mapped[str] = mapped_column(String(120), unique=True, nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(96), nullable=False)
    title: Mapped[str] = mapped_column(String(96), nullable=False)
    role: Mapped[str] = mapped_column(String(32), nullable=False)  # executive | country_manager | store_manager
    assigned_country: Mapped[str | None] = mapped_column(ForeignKey("countries.code"), nullable=True)
    assigned_store_id: Mapped[str | None] = mapped_column(ForeignKey("stores.id"), nullable=True)
    password_hash: Mapped[str] = mapped_column(String(128), nullable=False)
    avatar: Mapped[str] = mapped_column(String(255), default="")
    preferences: Mapped[dict[str, Any]] = mapped_column(JSON, default=dict)


class UserSession(Base):
    __tablename__ = "user_sessions"

    token: Mapped[str] = mapped_column(String(128), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class DailyStoreMetric(Base):
    __tablename__ = "daily_store_metrics"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    store_id: Mapped[str] = mapped_column(ForeignKey("stores.id"), index=True)
    metric_date: Mapped[date] = mapped_column(Date, index=True)
    store_revenue: Mapped[float] = mapped_column(Float, nullable=False)
    online_revenue: Mapped[float] = mapped_column(Float, nullable=False)
    orders: Mapped[int] = mapped_column(Integer, nullable=False)
    footfall: Mapped[int] = mapped_column(Integer, nullable=False)
    conversion_rate: Mapped[float] = mapped_column(Float, nullable=False)
    avg_dwell_min: Mapped[float] = mapped_column(Float, nullable=False)
    queue_sla_pct: Mapped[float] = mapped_column(Float, nullable=False)
    return_rate_pct: Mapped[float] = mapped_column(Float, nullable=False)


class HourlyFootfallMetric(Base):
    __tablename__ = "hourly_footfall_metrics"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    store_id: Mapped[str] = mapped_column(ForeignKey("stores.id"), index=True)
    weekday: Mapped[str] = mapped_column(String(12), nullable=False)
    hour_slot: Mapped[str] = mapped_column(String(12), nullable=False)
    avg_visitors: Mapped[int] = mapped_column(Integer, nullable=False)


class SensorHealthSnapshot(Base):
    __tablename__ = "sensor_health_snapshots"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    store_id: Mapped[str] = mapped_column(ForeignKey("stores.id"), index=True)
    service_name: Mapped[str] = mapped_column(String(96), nullable=False)
    region_label: Mapped[str] = mapped_column(String(64), nullable=False)
    status: Mapped[str] = mapped_column(String(24), nullable=False)  # operational | degraded | outage
    uptime_percent: Mapped[float] = mapped_column(Float, nullable=False)
    latency_ms: Mapped[int] = mapped_column(Integer, nullable=False)


class EcommerceDailyFunnel(Base):
    __tablename__ = "ecommerce_daily_funnel"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    country_code: Mapped[str] = mapped_column(ForeignKey("countries.code"), index=True)
    metric_date: Mapped[date] = mapped_column(Date, index=True)
    sessions: Mapped[int] = mapped_column(Integer, nullable=False)
    product_views: Mapped[int] = mapped_column(Integer, nullable=False)
    add_to_bag: Mapped[int] = mapped_column(Integer, nullable=False)
    checkout_started: Mapped[int] = mapped_column(Integer, nullable=False)
    completed_orders: Mapped[int] = mapped_column(Integer, nullable=False)


class OperationalEvent(Base):
    __tablename__ = "operational_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    country_code: Mapped[str | None] = mapped_column(String(8), nullable=True, index=True)
    store_id: Mapped[str | None] = mapped_column(String(48), nullable=True, index=True)
    actor: Mapped[str] = mapped_column(String(64), nullable=False)
    action: Mapped[str] = mapped_column(String(96), nullable=False)
    target: Mapped[str] = mapped_column(String(120), nullable=False)
    timestamp_label: Mapped[str] = mapped_column(String(32), nullable=False)
    tone: Mapped[str] = mapped_column(String(16), nullable=False)


class AiInsight(Base):
    __tablename__ = "ai_insights"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    scope_role: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    country_code: Mapped[str | None] = mapped_column(String(8), nullable=True, index=True)
    store_id: Mapped[str | None] = mapped_column(String(48), nullable=True, index=True)
    page_slug: Mapped[str] = mapped_column(String(48), nullable=False, index=True)
    severity: Mapped[str] = mapped_column(String(16), nullable=False)
    headline: Mapped[str] = mapped_column(String(180), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    metric_impact: Mapped[str] = mapped_column(String(64), nullable=False)
    action_label: Mapped[str] = mapped_column(String(64), nullable=False)


class RoleGlobalConfig(Base):
    __tablename__ = "role_global_configs"

    role: Mapped[str] = mapped_column(String(32), primary_key=True)
    config_json: Mapped[dict[str, Any]] = mapped_column(JSON, nullable=False)


class PageTemplate(Base):
    __tablename__ = "page_templates"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)  # e.g. "executive:executive-overview"
    role: Mapped[str] = mapped_column(String(32), index=True)
    slug: Mapped[str] = mapped_column(String(48), index=True)
    page_json: Mapped[dict[str, Any]] = mapped_column(JSON, nullable=False)


class AgentThread(Base):
    __tablename__ = "agent_threads"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True)
    title: Mapped[str] = mapped_column(String(160), default="SmartDash Assistant")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC))
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC))


class AgentMessage(Base):
    __tablename__ = "agent_messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    thread_id: Mapped[str] = mapped_column(ForeignKey("agent_threads.id"), index=True)
    role: Mapped[str] = mapped_column(String(16), nullable=False)  # user | assistant
    content: Mapped[str] = mapped_column(Text, nullable=False)
    ui_context: Mapped[dict[str, Any]] = mapped_column(JSON, default=dict)
    tool_names: Mapped[list[str]] = mapped_column(JSON, default=list)
    citations: Mapped[list[str]] = mapped_column(JSON, default=list)
    grounding_status: Mapped[str | None] = mapped_column(String(24), nullable=True)
    hitl_proposal_id: Mapped[str | None] = mapped_column(String(64), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC))


class AgentAuditLog(Base):
    __tablename__ = "agent_audit_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True)
    user_role: Mapped[str] = mapped_column(String(32), nullable=False)
    page_slug: Mapped[str | None] = mapped_column(String(48), nullable=True)
    tools_called: Mapped[list[str]] = mapped_column(JSON, default=list)
    grounding_status: Mapped[str] = mapped_column(String(24), nullable=False)
    blocked_reason: Mapped[str | None] = mapped_column(String(120), nullable=True)
    latency_ms: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC))


class TransferProposal(Base):
    __tablename__ = "transfer_proposals"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    requested_by_user_id: Mapped[str] = mapped_column(ForeignKey("users.id"), index=True)
    sku: Mapped[str] = mapped_column(ForeignKey("skus.sku"), nullable=False)
    from_warehouse_id: Mapped[str] = mapped_column(ForeignKey("warehouses.id"), nullable=False)
    to_warehouse_id: Mapped[str] = mapped_column(ForeignKey("warehouses.id"), nullable=False)
    quantity: Mapped[int] = mapped_column(Integer, nullable=False)
    rationale: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(24), default="pending")  # pending | approved | rejected
    resolved_by_user_id: Mapped[str | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=lambda: datetime.now(UTC))
    resolved_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
