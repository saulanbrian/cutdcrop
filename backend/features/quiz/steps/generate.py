"""Step ① of the quiz pipeline — source text in, raw questions out.

One call through the LLM text fallback chain (see infra/providers). The
structured response is not trusted yet; steps/validate.py cleans it.
"""

import logging

from openai.types.chat import ChatCompletionMessageParam

from features.quiz.models import QuizQuestions
from infra.providers import TEXT_FALLBACK_CHAIN, call_llm

logger = logging.getLogger(__name__)

MAX_INPUT_CHARS = 24000
COUNT_PLACEHOLDER = "{question_count_instruction}"


def _truncate(text: str) -> str:
    if len(text) <= MAX_INPUT_CHARS:
        return text
    logger.info("truncating source text to %d chars", MAX_INPUT_CHARS)
    return text[:MAX_INPUT_CHARS]


def generate_questions(
    prompt: str, text: str, count: int | None
) -> QuizQuestions:
    instruction = (
        "Write as many distinct questions as the material supports: aim for "
        "10 to 25, and stop at 40 even if the text is longer."
        if count is None
        else f"Write exactly {count} questions."
    )
    messages: list[ChatCompletionMessageParam] = [
        {"role": "system", "content": prompt.replace(COUNT_PLACEHOLDER, instruction)},
        {"role": "user", "content": _truncate(text)},
    ]
    result, model = call_llm(
        response_format=QuizQuestions,
        messages=messages,
        chain=TEXT_FALLBACK_CHAIN,
    )
    logger.info(
        "generated %d raw question(s) via %s (%s)",
        len(result.questions),
        model.model,
        model.provider,
    )
    return result
