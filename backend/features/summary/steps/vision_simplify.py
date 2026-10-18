"""Step ⑤ of the summary pipeline — page images in, simplified Markdown out.

Only runs when step ④ (text_simplify) returned no content at all. Pages
(base64 JPEGs from step ②, or rendered lazily by Summarizer.jpeg_pages)
go through the LLM vision fallback chain, one page per request.
"""

import logging
from typing import Any

from openai.types.chat import ChatCompletionMessageParam

from features.summary.steps.simplify_result import SummaryExtraction
from infra.providers import VISION_FALLBACK_CHAIN, call_llm

logger = logging.getLogger(__name__)

VISION_BATCH_SIZE = 1


def _build_vision_content(images_b64: list[str]) -> list[dict[str, Any]]:
    content: list[dict[str, Any]] = []
    for index, image in enumerate(images_b64):
        content.append({"type": "text", "text": f"Page {index + 1}:"})
        content.append(
            {
                "type": "image_url",
                "image_url": {"url": f"data:image/jpeg;base64,{image}"},
            }
        )
    return content


def simplify_pages(prompt: str, pages_b64: list[str]) -> SummaryExtraction:
    batches = [
        pages_b64[i : i + VISION_BATCH_SIZE]
        for i in range(0, len(pages_b64), VISION_BATCH_SIZE)
    ]
    merged: list[str] = []
    first: SummaryExtraction | None = None
    for index, batch in enumerate(batches):
        vision_content: Any = _build_vision_content(batch)
        vision_messages: list[ChatCompletionMessageParam] = [
            {"role": "system", "content": prompt},
            {"role": "user", "content": vision_content},
        ]
        result, _ = call_llm(
            response_format=SummaryExtraction,
            messages=vision_messages,
            chain=VISION_FALLBACK_CHAIN,
        )
        if first is None:
            first = result
        if result.content and result.content.strip():
            merged.append(result.content.strip())
        logger.info(
            "vision batch %d/%d done (%d pages)",
            index + 1,
            len(batches),
            len(batch),
        )
    if first is None:
        raise RuntimeError("No vision batches were processed")
    return SummaryExtraction(
        needs_vision=first.needs_vision,
        reason=first.reason,
        content="\n\n".join(merged) if merged else None,
    )
