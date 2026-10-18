import logging
import os
from typing import Any

from arq.connections import RedisSettings
from arq.typing import WorkerSettingsBase
from dotenv import load_dotenv

from features.quiz.task import quiz_task
from features.summary.task import summary_task

load_dotenv(override=True)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)-7s %(name)s: %(message)s",
    datefmt="%H:%M:%S",
)


def _redis_settings() -> RedisSettings:
    url = os.getenv("REDIS_URL")
    if url:
        return RedisSettings.from_dsn(url)
    return RedisSettings(
        host=os.getenv("REDIS_HOST", "localhost"),
        port=int(os.getenv("REDIS_PORT", "6379")),
    )


class WorkerSettings(WorkerSettingsBase):
    functions: list[Any] = [summary_task, quiz_task]
    redis_settings = _redis_settings()
    max_jobs = 2
