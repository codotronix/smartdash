# syntax=docker/dockerfile:1.7

# ------------------------------------------------------------------------------
# Stage 1: Build Vite + React + TypeScript frontend
# ------------------------------------------------------------------------------
FROM node:22-alpine AS fe-builder
WORKDIR /app/fe

COPY fe/package.json fe/package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci

COPY fe/ ./
COPY synthetic-data /app/synthetic-data
RUN npm run build

# ------------------------------------------------------------------------------
# Stage 2: Install Python + FastAPI backend dependencies with uv
# ------------------------------------------------------------------------------
FROM python:3.12-slim AS be-builder
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app/be
ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy

COPY be/pyproject.toml be/uv.lock ./
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --frozen --no-dev --no-install-project

COPY be/app ./app
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --frozen --no-dev --no-editable

# ------------------------------------------------------------------------------
# Stage 3: Minimal non-root runtime serving FastAPI + built SPA
# ------------------------------------------------------------------------------
FROM python:3.12-slim AS runtime

RUN groupadd --system smartdash \
    && useradd --system --gid smartdash --create-home smartdash \
    && mkdir -p /app/be/data \
    && chown -R smartdash:smartdash /app/be

WORKDIR /app/be

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/app/be/.venv/bin:$PATH" \
    STATIC_DIR="/app/be/static" \
    DATABASE_PATH="/app/be/data/smartdash.db"

COPY --from=be-builder --chown=smartdash:smartdash /app/be/.venv /app/be/.venv
COPY --from=be-builder --chown=smartdash:smartdash /app/be/app /app/be/app
COPY --from=fe-builder --chown=smartdash:smartdash /app/fe/dist /app/be/static
COPY --chown=smartdash:smartdash docs /app/docs

USER smartdash
EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD python -c "import os, urllib.request; urllib.request.urlopen(f'http://127.0.0.1:{os.getenv(\"PORT\", \"8000\")}/health')"

CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
