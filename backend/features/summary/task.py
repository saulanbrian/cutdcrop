"""arq entry point for summaries: loads the row, runs the pipeline, owns status writes.

The pipeline itself is Summarizer in summarizer.py; this file only wraps
it with Supabase persistence (PENDING → SUCCESS/ERROR).
"""

import logging
import time
from typing import Any

from features.summary.models import SummaryStatus, SummaryUpdate
from features.summary.summarizer import Summarizer
from services.summaries import get_summary, update_summary

logger = logging.getLogger(__name__)


class SupabaseSummarizer(Summarizer):
    """Persists status/content to supabase by overriding run()."""

    def __init__(self, summary_id: str, document_url: str) -> None:
        super().__init__(document_url)
        self.summary_id = summary_id

    def run(self) -> str:
        update_summary(self.summary_id, SummaryUpdate(status=SummaryStatus.PENDING))
        try:
            result = super().run()
        except Exception:
            update_summary(self.summary_id, SummaryUpdate(status=SummaryStatus.ERROR))
            raise
        update_summary(
            self.summary_id, SummaryUpdate(status=SummaryStatus.SUCCESS, content=result)
        )
        return result


async def summary_task(ctx: dict[str, Any], summary_id: str) -> None:
    try:
        summary = get_summary(summary_id)
    except Exception:
        logger.exception("Failed to load summary %s", summary_id)
        return

    if summary is None:
        logger.error("Summary %s not found", summary_id)
        return
    if not summary.document_url:
        logger.error("Summary %s has no document_url", summary_id)
        update_summary(summary_id, SummaryUpdate(status=SummaryStatus.ERROR))
        return

    summarizer = SupabaseSummarizer(summary_id, summary.document_url)
    started = time.perf_counter()
    try:
        summarizer.run()
    except Exception:
        logger.exception(
            "Summarization failed for summary %s after %.1fs",
            summary_id,
            time.perf_counter() - started,
        )
    else:
        logger.info(
            "summary %s done in %.1fs",
            summary_id,
            time.perf_counter() - started,
        )
