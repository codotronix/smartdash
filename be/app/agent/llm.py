import os
from typing import Literal

from langchain_core.language_models.chat_models import BaseChatModel
from langchain_openai import ChatOpenAI


def is_llm_configured() -> bool:
    return bool(os.getenv("OPENROUTER_API_KEY", "").strip())


def configure_langsmith_env() -> bool:
    """
    Synchronizes LANGSMITH_* and LANGCHAIN_* environment variables so LangGraph
    and LangChain v1+ trace reliably to LangSmith. Returns True if tracing is enabled.
    """
    tracing = os.getenv("LANGSMITH_TRACING", os.getenv("LANGCHAIN_TRACING_V2", "")).strip().lower() == "true"
    api_key = os.getenv("LANGSMITH_API_KEY", os.getenv("LANGCHAIN_API_KEY", "")).strip()
    if not tracing or not api_key:
        return False

    os.environ.setdefault("LANGCHAIN_TRACING_V2", "true")
    os.environ.setdefault("LANGSMITH_TRACING", "true")
    os.environ.setdefault("LANGCHAIN_API_KEY", api_key)
    os.environ.setdefault("LANGSMITH_API_KEY", api_key)

    endpoint = os.getenv("LANGSMITH_ENDPOINT", os.getenv("LANGCHAIN_ENDPOINT", "")).strip()
    if endpoint:
        os.environ.setdefault("LANGCHAIN_ENDPOINT", endpoint)

    has_agent_addr = bool(
        os.getenv("LANGSMITH_AGENT_ID", "").strip()
        and os.getenv("LANGSMITH_AGENT_ENVIRONMENT", "").strip()
    )

    if has_agent_addr:
        # LangSmith forbids setting both LANGSMITH_PROJECT and LANGSMITH_AGENT_* at the same time
        os.environ.pop("LANGSMITH_PROJECT", None)
        os.environ.pop("LANGCHAIN_PROJECT", None)
    else:
        os.environ.pop("LANGSMITH_AGENT_ENVIRONMENT", None)
        os.environ.pop("LANGSMITH_AGENT_ID", None)
        project = (
            os.getenv("LANGSMITH_PROJECT", "").strip()
            or os.getenv("LANGCHAIN_PROJECT", "").strip()
            or "smartdash"
        )
        os.environ.setdefault("LANGSMITH_PROJECT", project)
        os.environ.setdefault("LANGCHAIN_PROJECT", project)

    return True


def create_chat_model(tier: Literal["primary", "fast"] = "primary") -> BaseChatModel:
    """
    LLM-agnostic model factory backed by OpenRouter (OpenAI-compatible endpoint).
    Swap models via OPENROUTER_MODEL / OPENROUTER_FAST_MODEL (e.g. mistralai/mistral-nemo,
    google/gemini-2.5-flash, openai/gpt-4o-mini).
    """
    api_key = os.getenv("OPENROUTER_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("OPENROUTER_API_KEY is not configured")

    base_url = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1").strip()
    default_primary = os.getenv("OPENROUTER_MODEL", "openai/gpt-4o-mini").strip()
    default_fast = os.getenv("OPENROUTER_FAST_MODEL", default_primary).strip()
    model_name = default_primary if tier == "primary" else default_fast

    return ChatOpenAI(
        model=model_name,
        api_key=api_key,
        base_url=base_url,
        temperature=0.0,
        default_headers={
            "HTTP-Referer": "https://github.com/codotronix/smartdash",
            "X-Title": "SmartDash Retail AI",
        },
    )
