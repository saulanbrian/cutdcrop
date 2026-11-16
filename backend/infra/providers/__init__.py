import logging
from typing import TypeVar

from openai.types.chat import ChatCompletionMessageParam
from pydantic import BaseModel

from infra.providers.gemini import _call_gemini
from infra.providers.groq import _call_groq
from infra.providers.models import ModelConfig
from infra.providers.openrouter import _call_openrouter
from infra.llm_pool import (
    is_available,
    is_rate_limit_error,
    mark_busy,
    parse_retry_after,
)

logger = logging.getLogger(__name__)

T = TypeVar("T", bound=BaseModel)

TEXT_FALLBACK_CHAIN = [
    ModelConfig("openai/gpt-oss-120b", "groq"),
    ModelConfig("qwen/qwen3.8-27b", "groq"),
    ModelConfig("gemini-3.6-flash", "gemini"),
]

VISION_FALLBACK_CHAIN = [
    ModelConfig("gemini-3.6-flash", "gemini"),
    ModelConfig("qwen/qwen3.8-27b", "groq"),
    ModelConfig("google/gemma-4-26b-a4b-it:free", "openrouter"),
    ModelConfig("google/gemma-4-31b-it:free", "openrouter"),
]


def _rate_limit_reason(exc: Exception) -> str:
    status = getattr(exc, "status_code", None) or getattr(exc, "code", None)
    return str(status) if status is not None else type(exc).__name__


def _ordered_by_availability(
    model_list: list[ModelConfig],
) -> list[ModelConfig]:
    available: list[ModelConfig] = []
    busy: list[ModelConfig] = []
    for config in model_list:
        (available if is_available(config) else busy).append(config)
    return available + busy


def call_llm(
    response_format: type[T],
    messages: list[ChatCompletionMessageParam],
    chain: list[ModelConfig] | None = None,
) -> tuple[T, ModelConfig]:
    model_list = _ordered_by_availability(chain or TEXT_FALLBACK_CHAIN)
    last_error: Exception | None = None

    for i, config in enumerate(model_list):
        try:
            logger.info(
                "llm attempt %d/%d: %s (%s)",
                i + 1,
                len(model_list),
                config.model,
                config.provider,
            )
            if config.provider == "groq":
                result = _call_groq(config, messages, response_format)
            elif config.provider == "gemini":
                result = _call_gemini(config, messages, response_format)
            elif config.provider == "openrouter":
                result = _call_openrouter(config, messages, response_format)
            else:
                raise ValueError(f"unknown provider: {config.provider}")
            logger.info("llm ok via %s (%s)", config.model, config.provider)
            return result, config
        except Exception as e:
            if is_rate_limit_error(e):
                mark_busy(config, parse_retry_after(e), _rate_limit_reason(e))
            logger.warning(
                "Model %s (%s) failed: %s", config.model, config.provider, e
            )
            last_error = e
            continue

    raise RuntimeError(f"All models failed. Last error: {last_error}")
