"""HTTP entry point: enqueue a summary job and return 202 immediately.

All real work happens in task.py (arq worker) → summarizer.py.
"""

from fastapi import APIRouter, Request, status
from pydantic import BaseModel


class SummaryRequest(BaseModel):
    id: str


router = APIRouter(
    prefix="/summary",
    tags=["summary"],
)


@router.post("/request_summary", status_code=status.HTTP_202_ACCEPTED)
async def request_summary(payload: SummaryRequest, request: Request) -> dict[str, str]:
    await request.app.state.arq_redis.enqueue_job("summary_task", payload.id)
    return {"data": f"summary for {payload.id} is being processed"}