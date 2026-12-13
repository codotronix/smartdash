import hashlib
import secrets
from dataclasses import dataclass

from fastapi import Depends, Header, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Store, User, UserSession


def hash_password(password: str) -> str:
    return hashlib.sha256(f"smartdash:{password}".encode("utf-8")).hexdigest()


def verify_password(password: str, password_hash: str) -> bool:
    return secrets.compare_digest(hash_password(password), password_hash)


def issue_session_token(db: Session, user_id: str) -> str:
    token = secrets.token_urlsafe(32)
    db.add(UserSession(token=token, user_id=user_id))
    db.commit()
    return token


def get_current_user(
    authorization: str | None = Header(default=None),
    db: Session = Depends(get_db),
) -> User:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Bearer token",
        )
    token = authorization.removeprefix("Bearer ").strip()
    session = db.get(UserSession, token)
    if not session:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired or invalid",
        )
    user = db.get(User, session.user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )
    return user


@dataclass(frozen=True)
class EffectiveScope:
    role: str
    country_code: str | None
    store_id: str | None
    scope_label: str


def resolve_effective_scope(
    db: Session,
    user: User,
    requested_country: str | None = None,
    requested_store_id: str | None = None,
) -> EffectiveScope:
    """
    Clamps requested country/store filters to the authenticated user's RBAC bounds.
    """
    if user.role == "store_manager":
        store = db.get(Store, user.assigned_store_id) if user.assigned_store_id else None
        return EffectiveScope(
            role=user.role,
            country_code=store.country_code if store else user.assigned_country,
            store_id=user.assigned_store_id,
            scope_label=store.name if store else (user.assigned_store_id or "Assigned Store"),
        )

    if user.role == "country_manager":
        country = user.assigned_country
        if requested_store_id:
            store = db.get(Store, requested_store_id)
            if store and store.country_code == country:
                return EffectiveScope(
                    role=user.role,
                    country_code=country,
                    store_id=store.id,
                    scope_label=f"{country} · {store.name}",
                )
        return EffectiveScope(
            role=user.role,
            country_code=country,
            store_id=None,
            scope_label=f"{country} Region",
        )

    # Executive / CEO: unrestricted global -> country -> store drill-down
    if requested_store_id:
        store = db.get(Store, requested_store_id)
        if store:
            return EffectiveScope(
                role=user.role,
                country_code=store.country_code,
                store_id=store.id,
                scope_label=f"{store.country_code} · {store.name}",
            )

    if requested_country:
        return EffectiveScope(
            role=user.role,
            country_code=requested_country,
            store_id=None,
            scope_label=f"{requested_country} Country View",
        )

    return EffectiveScope(
        role=user.role,
        country_code=None,
        store_id=None,
        scope_label="Global (All 4 Countries)",
    )
