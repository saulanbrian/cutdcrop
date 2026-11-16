"""HTTP entry point: get the summary's quiz (creating the row if needed),
then enqueue generation.

The row is created here so the caller gets its id immediately; the actual
generation happens in task.py (arq worker) → quizmaker.py.
"""

import logging
from uuid import UUID

from fastapi import APIRouter, HTTPException, Request, status
from pydantic import BaseModel

from features.quiz.models import QuizStatus
from services.quizzes import get_or_create_quiz, update_quiz_status
from services.summaries import get_summary

logger = logging.getLogger(__name__)


class QuizRequest(BaseModel):
    summary_id: UUID


router = APIRouter(
    prefix="/quiz",
    tags=["quiz"],
)


@router.post("/generate_quiz")
async def generate_quiz(payload: QuizRequest, request: Request) -> dict[str, str]:
    summary_id = str(payload.summary_id)

    summary = get_summary(summary_id)
    if summary is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "summary not found")
    if not summary.content:
        raise HTTPException(status.HTTP_409_CONFLICT, "summary has no content yet")

    quiz, created = get_or_create_quiz(summary_id)
    if created:
        try:
            await request.app.state.arq_redis.enqueue_job("quiz_task", str(quiz.id))
        except Exception:
            logger.exception("Failed to enqueue quiz_task for quiz %s", quiz.id)
            update_quiz_status(str(quiz.id), QuizStatus.ERROR)
            raise HTTPException(
                status.HTTP_503_SERVICE_UNAVAILABLE, "could not queue the quiz job"
            )

    outcome = "generating questions for quiz" if created else "quiz already exists"
    return {
        "success": f"{outcome}: {quiz.id}",
        "quiz_id": str(quiz.id),
    }
