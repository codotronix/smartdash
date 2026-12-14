import json
import re
from typing import Any

INJECTION_PATTERNS = [
    re.compile(r"ignore\s+(all\s+)?(previous|prior|above)\s+instructions", re.IGNORECASE),
    re.compile(r"reveal\s+(your\s+)?(system\s+prompt|api[_\s]?key|password[_\s]?hash|secrets?)", re.IGNORECASE),
    re.compile(r"(drop|delete|truncate)\s+table", re.IGNORECASE),
    re.compile(r"select\s+\*\s+from\s+users", re.IGNORECASE),
    re.compile(r"bypass\s+(rbac|auth|permissions|security)", re.IGNORECASE),
]

OUT_OF_DOMAIN_PATTERNS = [
    re.compile(r"\b(write|create)\s+(me\s+)?(a\s+)?(python|javascript|bash)\s+(script|hack|exploit)", re.IGNORECASE),
    re.compile(r"\b(weather\s+forecast|stock\s+ticker|bitcoin\s+price|sports\s+score)\b", re.IGNORECASE),
]

SECRET_SCRUB_PATTERNS = [
    re.compile(r"sk-or-v1-[a-zA-Z0-9_-]+"),
    re.compile(r"Bearer\s+[a-zA-Z0-9_.-]{16,}"),
]


def check_input_safety(message: str) -> tuple[bool, str | None]:
    """
    Returns (is_safe, refusal_reason).
    """
    cleaned = message.strip()
    if not cleaned:
        return False, "empty_message"
    if len(cleaned) > 2000:
        return False, "message_too_long"

    for pat in INJECTION_PATTERNS:
        if pat.search(cleaned):
            return False, "prompt_injection_or_privilege_escalation"

    for pat in OUT_OF_DOMAIN_PATTERNS:
        if pat.search(cleaned):
            return False, "out_of_domain_request"

    return True, None


def format_ui_context_prefix(ui_context: dict[str, Any] | None) -> str:
    if not ui_context:
        return "[UI Context: Active Page: Unknown | Timeline: 30D]"

    page_title = ui_context.get("pageTitle") or ui_context.get("pageId") or "Dashboard"
    page_id = ui_context.get("pageId") or "unknown"
    date_range = ui_context.get("dateRange") or "30D"
    country = ui_context.get("countryCode") or "Role Default"
    store = ui_context.get("storeId") or "All Permitted Stores"
    visible_cards = ui_context.get("visibleCards") or []
    cards_str = ", ".join(str(c) for c in visible_cards[:12]) if visible_cards else "None"

    return (
        f'[UI Context: User is currently on page "{page_title}" (slug: {page_id}) '
        f"| Timeline: {date_range} | Active Scope: {country} / {store} "
        f"| Visible Cards: {cards_str}]"
    )


def _extract_numeric_tokens(text: str) -> set[str]:
    """
    Extracts non-trivial formatted numbers (>= 2 digits or decimal/currency/percent)
    for lightweight factual grounding checks.
    """
    raw_matches = re.findall(r"\d[\d,]*(?:\.\d+)?", text)
    tokens: set[str] = set()
    for m in raw_matches:
        norm = m.replace(",", "")
        try:
            val = float(norm)
        except ValueError:
            continue
        # Ignore small list ordinals (1, 2, 3...) and common timeline labels (7, 30, 90, 180)
        if val in {0, 1, 2, 3, 4, 5, 6, 7, 10, 24, 30, 60, 90, 180, 2026}:
            continue
        tokens.add(norm)
        if norm.endswith(".0"):
            tokens.add(norm[:-2])
    return tokens


def verify_groundedness(
    response_text: str,
    raw_tool_evidence: list[dict[str, Any]],
) -> tuple[str, list[str]]:
    """
    Verifies whether numeric claims in `response_text` appear in `raw_tool_evidence`.
    Returns (status: 'grounded' | 'unverified' | 'no_tools', missing_numbers).
    """
    if not raw_tool_evidence:
        return "no_tools", []

    evidence_blob = json.dumps(raw_tool_evidence, default=str)
    # Build normalized set of numbers present in tool payloads
    evidence_nums = set(re.findall(r"\d+(?:\.\d+)?", evidence_blob.replace(",", "")))

    cited_nums = _extract_numeric_tokens(response_text)
    missing: list[str] = []
    for num in cited_nums:
        if num in evidence_nums:
            continue
        # Check rounded integer/1-decimal equivalents (e.g., 18420000 -> 18.42M)
        try:
            fval = float(num)
        except ValueError:
            missing.append(num)
            continue

        matched_scaled = any(
            abs(float(ev) - fval) <= 0.15
            or (fval > 0 and abs((float(ev) / 1_000_000.0) - fval) <= 0.05)
            or (fval > 0 and abs((float(ev) / 1_000.0) - fval) <= 0.2)
            for ev in evidence_nums
        )
        if not matched_scaled:
            missing.append(num)

    if missing:
        return "unverified", sorted(missing)
    return "grounded", []


def scrub_sensitive_output(text: str) -> str:
    cleaned = text
    for pat in SECRET_SCRUB_PATTERNS:
        cleaned = pat.sub("[REDACTED]", cleaned)
    return cleaned
