"""Step ⑤ of the summary pipeline — page images in, simplified Markdown out.

Only runs when step ④ (text_simplify) returned no content at all. Pages
(base64 JPEGs from step ②, or rendered lazily by Summarizer.jpeg_pages)
go through the LLM vision fallback chain, one page per request.
"""

import logging

from openai.types.chat import ChatCompletionMessageParam

from features.summary.steps.simplify_result import SummaryExtraction
from infra.providers import VISION_FALLBACK_CHAIN, call_llm

logger = logging.getLogger(__name__)


def simplify_pages(prompt: str, pages_b64: list[str]) -> SummaryExtraction:
    extracted: list[str] = []
    for index, image in enumerate(pages_b64, start=1):
        messages: list[ChatCompletionMessageParam] = [
            {"role": "system", "content": prompt},
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": f"Page {index}:"},
                    {
                        "type": "image_url",
                        "image_url": {"url": f"data:image/jpeg;base64,{image}"},
                    },
                ],
            },
        ]
        result, _ = call_llm(
            response_format=SummaryExtraction,
            messages=messages,
            chain=VISION_FALLBACK_CHAIN,
        )
        if result.content and result.content.strip():
            extracted.append(result.content.strip())
        logger.info("vision page %d/%d done", index, len(pages_b64))

    return SummaryExtraction(content="\n\n".join(extracted) if extracted else None)
