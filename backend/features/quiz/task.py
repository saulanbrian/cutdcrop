"""arq entry point for quizzes: loads the quiz and its summary text, runs the
generation pipeline, owns status writes (PENDING → SUCCESS/ERROR) and the
question/option inserts.

The pipeline itself is QuizMaker in quizmaker.py.
"""

import logging
from typing import Any

from features.quiz.models import Quiz, QuizStatus
from features.quiz.quizmaker import QuizMaker
from services.quizzes import get_quiz, save_questions, update_quiz_status
from services.summaries import get_summary

logger = logging.getLogger(__name__)


class SupabaseQuizMaker(QuizMaker):
    """Persists status and questions to supabase by overriding run()."""

    def __init__(self, quiz_id: str, text: str) -> None:
        super().__init__(text)
        self.quiz_id = quiz_id

    def run(self) -> Quiz:
        update_quiz_status(self.quiz_id, QuizStatus.PENDING)
        try:
            quiz = super().run()
            save_questions(self.quiz_id, quiz.questions)
            update_quiz_status(self.quiz_id, QuizStatus.SUCCESS)
        except Exception:
            update_quiz_status(self.quiz_id, QuizStatus.ERROR)
            raise
        return quiz


async def quiz_task(ctx: dict[str, Any], quiz_id: str) -> None:
    try:
        quiz = get_quiz(quiz_id)
    except Exception:
        logger.exception("Failed to load quiz %s", quiz_id)
        return

    if quiz is None:
        logger.error("Quiz %s not found", quiz_id)
        return

    try:
        summary = get_summary(str(quiz.ref))
    except Exception:
        logger.exception("Failed to load summary %s for quiz %s", quiz.ref, quiz_id)
        update_quiz_status(quiz_id, QuizStatus.ERROR)
        return

    if summary is None or not summary.content:
        logger.error("Summary %s has no content for quiz %s", quiz.ref, quiz_id)
        update_quiz_status(quiz_id, QuizStatus.ERROR)
        return

    try:
        SupabaseQuizMaker(quiz_id, summary.content).run()
    except Exception:
        logger.exception("Quiz generation failed for %s", quiz_id)
