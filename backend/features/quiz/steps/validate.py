"""Step ② of the quiz pipeline — raw questions in, insertable questions out.

Pure functions: no I/O. Drops anything the options/questions tables would
reject or the UI cannot render, then caps the result. Uniqueness is the
prompt's job (prompts/generate_quiz.txt), not a filter here.
"""

import logging

from features.quiz.models import Option, Question, QuestionType

logger = logging.getLogger(__name__)

MIN_OPTIONS = 3
MAX_CHOICE_OPTIONS = 5
MAX_QUESTIONS = 40
TRUE_WORDS = {"true", "t", "yes", "correct"}
FALSE_WORDS = {"false", "f", "no", "incorrect"}


def _true_false_value(value: str) -> str:
    """Canonical lowercase "true"/"false", or "" when the value means neither."""
    lowered = value.strip().lower()
    if lowered in TRUE_WORDS:
        return "true"
    if lowered in FALSE_WORDS:
        return "false"
    return ""


def _clean_options(question: Question) -> list[Option] | None:
    """The question's options, or None when the UI could not render them."""
    options: list[Option] = []
    seen: set[str] = set()
    for option in question.options:
        value = " ".join(option.value.split())
        if question.type is QuestionType.TRUE_OR_FALSE:
            value = _true_false_value(value)
        if not value or value.lower() in seen:
            continue
        seen.add(value.lower())
        options.append(Option(value=value, is_correct=option.is_correct))

    if question.type is QuestionType.TRUE_OR_FALSE:
        if {option.value for option in options} != {"true", "false"}:
            return None
    elif not MIN_OPTIONS <= len(options) <= MAX_CHOICE_OPTIONS:
        return None

    return options if sum(option.is_correct for option in options) == 1 else None


def clean_questions(
    questions: list[Question], count: int | None = None
) -> list[Question]:
    limit = MAX_QUESTIONS if count is None else max(1, min(count, MAX_QUESTIONS))
    kept: list[Question] = []
    for question in questions:
        if len(kept) >= limit:
            break
        text = " ".join(question.text.split())
        if not text:
            continue
        options = _clean_options(question)
        if options is None:
            logger.info("dropping malformed question: %s", text[:60])
            continue
        kept.append(Question(text=text, type=question.type, options=options))
    return kept
