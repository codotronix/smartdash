from contextlib import asynccontextmanager
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

_BE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(_BE_DIR / ".env")
load_dotenv(_BE_DIR.parent / ".env")

from app.agent.llm import configure_langsmith_env
configure_langsmith_env()

from app.database import SessionLocal
from app.routers import agent, auth, config, retail
from app.seed import seed_database


@asynccontextmanager
async def lifespan(_app: FastAPI):
    with SessionLocal() as db:
        seed_database(db, reset=False)
    yield


app = FastAPI(
    title="SmartDash Retail Telemetry API",
    version="0.4.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://localhost:6006",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(config.router)
app.include_router(retail.router)
app.include_router(agent.router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


_static_dir = Path(os.getenv("STATIC_DIR", str(Path(__file__).resolve().parent.parent / "static")))
if _static_dir.is_dir():
    app.mount("/", StaticFiles(directory=_static_dir, html=True), name="frontend")
