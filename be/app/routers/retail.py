from typing import Any

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.auth import get_current_user, resolve_effective_scope
from app.database import get_db
from app.models import User
from app.schemas import BatchedRetailRequest, DateRangeKey
from app.services.retail_analytics import (
    compute_ecommerce_batch,
    compute_executive_batch,
    compute_globe_stores,
    compute_stores_batch,
    compute_warehouse_batch,
)

router = APIRouter(prefix="/api/v1/retail", tags=["retail"])


@router.post("/executive")
def batch_executive(
    payload: BatchedRetailRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, dict[str, Any]]:
    scope = resolve_effective_scope(db, user, payload.countryCode, payload.storeId)
    return compute_executive_batch(db, scope, payload.dateRange, payload.components)


@router.post("/stores")
def batch_stores(
    payload: BatchedRetailRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, dict[str, Any]]:
    scope = resolve_effective_scope(db, user, payload.countryCode, payload.storeId)
    return compute_stores_batch(db, scope, payload.dateRange, payload.components)


@router.post("/ecommerce")
def batch_ecommerce(
    payload: BatchedRetailRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, dict[str, Any]]:
    scope = resolve_effective_scope(db, user, payload.countryCode, payload.storeId)
    return compute_ecommerce_batch(db, scope, payload.dateRange, payload.components)


@router.post("/warehouse")
def batch_warehouse(
    payload: BatchedRetailRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, dict[str, Any]]:
    scope = resolve_effective_scope(db, user, payload.countryCode, payload.storeId)
    return compute_warehouse_batch(db, scope, payload.dateRange, payload.components)


@router.get("/globe-stores")
def get_globe_stores(
    dateRange: DateRangeKey = Query(default="30D"),
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    # Use the user's RBAC base scope so all accessible stores remain visible on the globe
    scope = resolve_effective_scope(db, user, None, None)
    return compute_globe_stores(db, scope, dateRange)
