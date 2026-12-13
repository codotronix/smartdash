from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, issue_session_token, verify_password
from app.database import get_db
from app.models import User, UserSession
from app.schemas import DemoUserOut, LoginRequest, LoginResponse, UserOut

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])


def _to_user_out(user: User) -> UserOut:
    return UserOut(
        id=user.id,
        email=user.email,
        name=user.name,
        title=user.title,
        avatar=user.avatar,
        role=user.role,
        assignedCountry=user.assigned_country,
        assignedStoreId=user.assigned_store_id,
        preferences=user.preferences or {},
    )


@router.get("/demo-users", response_model=list[DemoUserOut])
def list_demo_users(db: Session = Depends(get_db)) -> list[DemoUserOut]:
    users = db.query(User).all()
    return [
        DemoUserOut(
            id=u.id,
            email=u.email,
            name=u.name,
            title=u.title,
            role=u.role,
            assignedCountry=u.assigned_country,
            assignedStoreId=u.assigned_store_id,
        )
        for u in users
    ]


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> LoginResponse:
    user = db.query(User).filter(User.email == payload.email.strip().lower()).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    token = issue_session_token(db, user.id)
    return LoginResponse(token=token, user=_to_user_out(user))


@router.post("/logout")
def logout(
    authorization: str | None = Header(default=None),
    db: Session = Depends(get_db),
) -> dict[str, bool]:
    if authorization and authorization.startswith("Bearer "):
        token = authorization.removeprefix("Bearer ").strip()
        session = db.get(UserSession, token)
        if session:
            db.delete(session)
            db.commit()
    return {"ok": True}


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(get_current_user)) -> UserOut:
    return _to_user_out(user)
