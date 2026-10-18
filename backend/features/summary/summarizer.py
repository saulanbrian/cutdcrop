"""Document → simplified Markdown. The pipeline, in order:

  ① download          services/summary_bucket.py
  ② read text         steps/text_extraction.py  (pdftotext fast path, OCR fallback)
  ③ chunk             steps/chunking.py         (~3K tokens per piece)
  ④ simplify chunks   steps/text_simplify.py    (LLM chain, sticky model)
  ⑤ vision fallback   steps/vision_simplify.py  (only if ④ returned nothing)
  ⑥ raw text          last resort

Status writes live in task.py (SupabaseSummarizer.run).
"""

import base64
import logging
import time
from functools import cached_property
from pathlib import Path

from features.summary.steps.chunking import chunk_document
from features.summary.steps.simplify_result import clean_markdown
from features.summary.steps.text_extraction import file_to_jpeg, read_text
from features.summary.steps.text_simplify import simplify_chunks
from features.summary.steps.vision_simplify import simplify_pages
from services.summary_bucket import download_document

PROMPT_PATH = Path(__file__).parent / "prompts" / "simplify.txt"

logger = logging.getLogger(__name__)


def _load_prompt() -> str:
    return PROMPT_PATH.read_text()


class Summarizer:
    """Takes a storage document path and returns simplified Markdown.

    The only supabase interaction in the base class is the initial document
    download. Persistence (status/content) is done by overriding run() in a
    subclass — see SupabaseSummarizer in task.py.
    """

    def __init__(self, document_url: str) -> None:
        self.document_url = document_url
        self.file_bytes: bytes = b""
        self.extracted_text: str = ""
        self.result: str | None = None
        self.pages: list[bytes] = []

    @cached_property
    def jpeg_pages(self) -> list[bytes]:
        """Page images for the vision pass — renders only if read_text didn't."""
        if self.pages:
            return self.pages
        pages = file_to_jpeg(self.file_bytes)
        if not pages:
            raise RuntimeError("Document produced no pages to read")
        return pages

    @cached_property
    def pages_b64(self) -> list[str]:
        """Base64 of jpeg_pages for vision prompts."""
        return [base64.b64encode(page).decode("utf-8") for page in self.jpeg_pages]

    def _extract(self) -> str:
        prompt = _load_prompt()
        chunks = chunk_document(self.extracted_text)
        logger.info("extracting %d chunk(s)", len(chunks))
        if chunks:
            simplified = simplify_chunks(prompt, chunks)
            if simplified is not None:
                return simplified

        logger.info("text extraction returned no content, attempting vision")
        try:
            vision = simplify_pages(prompt, self.pages_b64)
            if vision.content and vision.content.strip():
                return clean_markdown(vision.content)
        except Exception:
            logger.exception("vision extraction failed")

        logger.warning("all LLM extraction failed, returning raw extracted text")
        if self.extracted_text and self.extracted_text.strip():
            return clean_markdown(self.extracted_text)

        raise RuntimeError("All extraction methods failed - no content available")

    def run(self) -> str:
        self.file_bytes = download_document(self.document_url)
        logger.info("downloaded %d bytes", len(self.file_bytes))

        read = read_text(self.file_bytes)
        self.extracted_text = read.text
        self.pages = read.pages
        logger.info("read text via %s: %d chars", read.source, len(read.text))

        extract_started = time.perf_counter()
        self.result = self._extract()
        logger.info("extract finished in %.1fs", time.perf_counter() - extract_started)
        return self.result
