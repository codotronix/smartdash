import os
from typing import Literal

from langchain_core.language_models.chat_models import BaseChatModel
from langchain_openai import ChatOpenAI


def is_llm_configured() -> bool:
    return bool(os.getenv("OPENROUTER_API_KEY", "").strip())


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
