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

from infra.llm import groq_client
from infra.providers.models import ModelConfig
from infra.providers.utils import _strip_markdown_json

T = TypeVar("T", bound=BaseModel)

MAX_COMPLETION_TOKENS = 16384

logger = logging.getLogger(__name__)


def _is_retryable(exc: BaseException) -> bool:
    if isinstance(exc, APIConnectionError):
        return True
    if isinstance(exc, APIStatusError):
        return exc.status_code >= 500
    return False


def _with_schema_hint(
    messages: list[ChatCompletionMessageParam], schema: dict[str, Any]
) -> list[ChatCompletionMessageParam]:
    hint = (
        "Respond with a single JSON object that strictly matches this JSON "
        f"schema:\n{json.dumps(schema)}\n"
        "Do not include any text outside the JSON object."
    )
    hinted: list[ChatCompletionMessageParam] = []
    injected = False
    for msg in messages:
        if msg.get("role") == "system" and not injected:
            content = msg.get("content", "")
            merged = f"{content}\n\n{hint}" if isinstance(content, str) else hint
            hinted.append({"role": "system", "content": merged})  # type: ignore[typeddict-item]
            injected = True
        else:
            hinted.append(msg)
    if not injected:
        hinted.insert(0, {"role": "system", "content": hint})
    return hinted


def _call_groq(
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
        schema = response_format.model_json_schema()
        response = groq_client().chat.completions.create(
            model=config.model,
            messages=_with_schema_hint(messages, schema),
            response_format={"type": "json_object"},
            max_completion_tokens=MAX_COMPLETION_TOKENS,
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
            logger.warning("Groq validation failed for %s: %s", config.model, e)
            raise RuntimeError(f"Validation failed: {e}")

    try:
        return _do_call()
    except Exception as e:
        logger.warning("Groq call failed: %s (%s) — %s", config.model, config.provider, e)
        raise
