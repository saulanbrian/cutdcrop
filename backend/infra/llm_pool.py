import logging
import os
import re
from functools import lru_cache

import redis
from google.genai import errors
from openai import RateLimitError
from openai._exceptions import APIStatusError

from infra.providers.models import ModelConfig

logger = logging.getLogger(__name__)

BUSY_KEY_PREFIX = "llm:busy"
DEFAULT_COOLDOWN_S = 60
MAX_COOLDOWN_S = 86_400

_GEMINI_RETRY_RE = re.compile(r"(\d+)h\s*(?:(\d+)m)?\s*(?:(\d+)s)?")


@lru_cache(maxsize=1)
def _redis() -> redis.Redis:
    url = os.getenv("REDIS_URL")
    if url:
        return redis.Redis.from_url(url)
    return redis.Redis(
        host=os.getenv("REDIS_HOST", "localhost"),
        port=int(os.getenv("REDIS_PORT", "6379")),
    )


def _busy_key(config: ModelConfig) -> str:
    return f"{BUSY_KEY_PREFIX}:{config.provider}:{config.model}"


def is_available(config: ModelConfig) -> bool:
    try:
        return not bool(_redis().exists(_busy_key(config)))
    except Exception:
        logger.exception("pool: redis unavailable, treating %s as available", config.model)
        return True


def mark_busy(config: ModelConfig, seconds: int, reason: str) -> None:
    try:
        _redis().set(_busy_key(config), reason, ex=max(1, min(seconds, MAX_COOLDOWN_S)))
        logger.info(
            "pool: %s (%s) busy for %ds (%s)",
            config.model,
            config.provider,
            seconds,
            reason,
        )
    except Exception:
        logger.exception("pool: failed to mark %s busy", config.model)


def is_rate_limit_error(exc: BaseException) -> bool:
    if isinstance(exc, RateLimitError):
        return True
    if isinstance(exc, APIStatusError):
        return exc.status_code in (413, 429)
    if isinstance(exc, errors.APIError):
        return exc.code == 429
    return False


def parse_retry_after(exc: BaseException) -> int:
    match = _GEMINI_RETRY_RE.search(str(exc))
    if match:
        hours, minutes, seconds = (int(g) if g else 0 for g in match.groups())
        total = hours * 3600 + minutes * 60 + seconds
        if total > 0:
            return min(total, MAX_COOLDOWN_S)

    response = getattr(exc, "response", None)
    headers = getattr(response, "headers", None)
    if headers is not None:
        raw = headers.get("retry-after")
        if raw is not None:
            try:
                return max(1, min(int(raw), MAX_COOLDOWN_S))
            except (TypeError, ValueError):
                pass
    return DEFAULT_COOLDOWN_S
