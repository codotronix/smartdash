from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import get_current_user
from app.database import get_db
from app.models import Country, PageTemplate, RoleGlobalConfig, Store, User

router = APIRouter(prefix="/api/v1", tags=["config"])


@router.get("/global-elements")
def get_global_elements(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    role_cfg = db.get(RoleGlobalConfig, user.role)
    if not role_cfg:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Global config for role '{user.role}' not found",
        )

    # Build role-scoped drill-down options
    countries_q = db.query(Country)
    stores_q = db.query(Store)
    if user.role == "country_manager" and user.assigned_country:
        countries_q = countries_q.filter(Country.code == user.assigned_country)
        stores_q = stores_q.filter(Store.country_code == user.assigned_country)
    elif user.role == "store_manager" and user.assigned_store_id:
        stores_q = stores_q.filter(Store.id == user.assigned_store_id)
        countries_q = countries_q.filter(Country.code == user.assigned_country)

    countries = [
        {"code": c.code, "name": c.name, "region": c.region}
        for c in countries_q.order_by(Country.name).all()
    ]
    stores = [
        {"id": s.id, "name": s.name, "countryCode": s.country_code, "city": s.city, "format": s.format}
        for s in stores_q.order_by(Store.name).all()
    ]

    return {
        **role_cfg.config_json,
        "user": {
            "id": user.id,
            "email": user.email,
            "name": user.name,
            "avatar": user.avatar,
            "role": user.title,
            "roleKey": user.role,
            "assignedCountry": user.assigned_country,
            "assignedStoreId": user.assigned_store_id,
            "preferences": user.preferences or {},
        },
        "scopeOptions": {
            "canSelectCountry": user.role == "executive",
            "canSelectStore": user.role in ("executive", "country_manager"),
            "countries": countries,
            "stores": stores,
        },
    }


@router.get("/pages/{page_id}")
def get_page_template(
    page_id: str,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    template = (
        db.query(PageTemplate)
        .filter(PageTemplate.role == user.role, PageTemplate.slug == page_id)
        .first()
    )
    if not template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Page '{page_id}' not found for role '{user.role}'",
        )
    return template.page_json
