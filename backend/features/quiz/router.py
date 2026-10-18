from fastapi import APIRouter, Request
from pydantic import BaseModel


class QuizRequest(BaseModel):
    quiz_id: str


router = APIRouter(
    prefix="/quiz",
    tags=["quiz"],
)


@router.post("/generate_quiz")
async def generate_quiz(payload: QuizRequest, request: Request) -> dict[str, str]:
    await request.app.state.arq_redis.enqueue_job("quiz_task", payload.quiz_id)
    return {"success": f"generating questions for quiz: {payload.quiz_id}"}