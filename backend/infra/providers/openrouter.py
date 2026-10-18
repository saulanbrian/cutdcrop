import json
import logging
from typing import Any, TypeVar

from openai import APIConnectionError
from openai._exceptions import APIStatusError
from openai.types.chat import ChatCompletionMessageParam
from pydantic import BaseModel, ValidationError
from tenacity import (
    retry,
    retry_if_exception,
    stop_after_attempt,
    wait_random_exponential,
)

from infra.llm import openrouter_client
from infra.providers.models import ModelConfig
from infra.providers.utils import _strip_markdown_json

T = TypeVar("T", bound=BaseModel)

logger = logging.getLogger(__name__)


def _is_retryable(exc: BaseException) -> bool:
    if isinstance(exc, APIConnectionError):
        return True
    if isinstance(exc, APIStatusError):
        return exc.status_code >= 500
    return False


def _build_json_schema(response_format: type[BaseModel]) -> dict[str, Any]:
    """Generate JSON schema from Pydantic model for structured output."""
    schema = response_format.model_json_schema()
    return {
        "type": "json_schema",
        "json_schema": {
            "name": response_format.__name__,
            "schema": schema,
            "strict": True,
        },
    }


def _call_openrouter(
    config: ModelConfig,
    messages: list[ChatCompletionMessageParam],
    response_format: type[T],
) -> T:
    @retry(
        retry=retry_if_exception(_is_retryable),
        stop=stop_after_attempt(2),
        wait=wait_random_exponential(multiplier=1, min=1, max=10),
        reraise=True,
    )
    def _do_call() -> T:
        schema = _build_json_schema(response_format)
        response = openrouter_client().chat.completions.create(
            model=config.model,
            messages=messages,
            response_format=schema,  # type: ignore[call-overload]
        )
        raw_content = response.choices[0].message.content
        if raw_content is None or not raw_content.strip():
            raise RuntimeError("Model returned empty content")

        cleaned = _strip_markdown_json(raw_content)
        if not cleaned.strip():
            raise RuntimeError("Model returned whitespace-only content")

        try:
            return response_format.model_validate_json(cleaned)
        except ValidationError as e:
            logger.warning("OpenRouter validation failed for %s: %s", config.model, e)
            raise RuntimeError(f"Validation failed: {e}")

    try:
        return _do_call()
    except Exception as e:
        logger.warning("OpenRouter call failed: %s (%s) — %s", config.model, config.provider, e)
        raise
