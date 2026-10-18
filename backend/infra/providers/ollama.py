import json
from typing import Any, TypeVar

import httpx
from openai.types.chat import ChatCompletionMessageParam
from pydantic import BaseModel, ValidationError
from tenacity import (
    retry,
    retry_if_exception,
    stop_after_attempt,
    wait_random_exponential,
)

from infra.llm import ollama_settings
from infra.providers.models import ModelConfig
from infra.providers.utils import _strip_markdown_json

T = TypeVar("T", bound=BaseModel)

OLLAMA_TIMEOUT_S = 180.0


def _is_retryable(exc: BaseException) -> bool:
    if isinstance(exc, httpx.HTTPStatusError):
        status = exc.response.status_code
        return status == 429 or status >= 500
    if isinstance(exc, httpx.RequestError):
        return True
    return False


def _extract_b64(url: str) -> str:
    if url.startswith("data:") and "," in url:
        return url.split(",", 1)[1]
    return url


def _map_content(content: Any) -> tuple[str, list[str]]:
    if isinstance(content, str):
        return content, []
    if not isinstance(content, list):
        return str(content), []

    text_parts: list[str] = []
    images: list[str] = []
    for item in content:
        if not isinstance(item, dict):
            text_parts.append(str(item))
        elif item.get("type") == "text":
            text_parts.append(item.get("text", ""))
        elif item.get("type") == "image_url":
            url = item.get("image_url", {}).get("url", "")
            images.append(_extract_b64(url))
    return "\n".join(text_parts), images


def _map_messages(messages: list[ChatCompletionMessageParam]) -> list[dict[str, Any]]:
    mapped: list[dict[str, Any]] = []
    for msg in messages:
        text, images = _map_content(msg.get("content", ""))
        entry: dict[str, Any] = {"role": msg.get("role", "user"), "content": text}
        if images:
            entry["images"] = images
        mapped.append(entry)
    return mapped


def _parse_content(raw_content: str, response_format: type[T]) -> T:
    cleaned = _strip_markdown_json(raw_content)
    try:
        return response_format.model_validate_json(cleaned)
    except ValidationError:
        return response_format.model_validate(json.loads(cleaned))


def _call_ollama(
    config: ModelConfig,
    messages: list[ChatCompletionMessageParam],
    response_format: type[T],
) -> T:
    @retry(
        retry=retry_if_exception(_is_retryable),
        stop=stop_after_attempt(3),
        wait=wait_random_exponential(multiplier=1, min=2, max=30),
        reraise=True,
    )
    def _do_call() -> T:
        url, api_key = ollama_settings()
        response = httpx.post(
            url,
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": config.model,
                "messages": _map_messages(messages),
                "format": response_format.model_json_schema(),
                "stream": False,
            },
            timeout=OLLAMA_TIMEOUT_S,
        )
        response.raise_for_status()
        raw_content = response.json()["message"]["content"]
        if raw_content is None:
            raise RuntimeError("Ollama returned empty content")
        return _parse_content(raw_content, response_format)

    return _do_call()
