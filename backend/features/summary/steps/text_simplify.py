"""Step ④ of the summary pipeline — chunks in, simplified Markdown out.

Sends each chunk through the LLM text fallback chain (see
infra/providers). Sticky: the model that succeeded on a chunk is tried
first on the next one. A chunk whose call fails falls back to its raw
text. Returns None only when no chunk produced content — the caller
then tries step ⑤ (vision).
"""

import logging

from openai.types.chat import ChatCompletionMessageParam

from features.summary.steps.simplify_result import SummaryExtraction, clean_markdown
from infra.providers import TEXT_FALLBACK_CHAIN, call_llm
from infra.providers.models import ModelConfig

logger = logging.getLogger(__name__)


def _sticky_chain(preferred: ModelConfig | None) -> list[ModelConfig]:
    if preferred is None:
        return TEXT_FALLBACK_CHAIN
    return [preferred] + [m for m in TEXT_FALLBACK_CHAIN if m != preferred]


def _chunk_section(chunk: str, index: int, total: int) -> str:
    if total == 1:
        return f"Document text:\n\n{chunk}"
    return (
        f"Document section {index + 1}/{total} "
        f"(continuation of the same document):\n\n{chunk}"
    )


def simplify_chunks(prompt: str, chunks: list[str]) -> str | None:
    pieces: list[str] = []
    got_content = False
    preferred: ModelConfig | None = None
    for index, chunk in enumerate(chunks):
        messages: list[ChatCompletionMessageParam] = [
            {"role": "system", "content": prompt},
            {"role": "user", "content": _chunk_section(chunk, index, len(chunks))},
        ]
        try:
            result, model = call_llm(
                response_format=SummaryExtraction,
                messages=messages,
                chain=_sticky_chain(preferred),
            )
        except Exception:
            logger.exception(
                "chunk %d/%d failed, falling back to its raw text",
                index + 1,
                len(chunks),
            )
            pieces.append(clean_markdown(chunk))
            continue
        preferred = model
        content = (result.content or "").strip()
        if content:
            pieces.append(clean_markdown(content))
            got_content = True
        else:
            logger.info("chunk %d/%d returned no content", index + 1, len(chunks))
            pieces.append(clean_markdown(chunk))
        logger.info("chunk %d/%d done", index + 1, len(chunks))
    if not got_content:
        return None
    return "\n\n".join(pieces)
