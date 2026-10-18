"""Step ② of the summary pipeline — document bytes in, (text, source, pages) out.

Called by Summarizer.run(); the result feeds step ③ (chunking). Pages are
returned only on the OCR path and reused by step ⑤ (vision) if needed.

Shells out to poppler-utils binaries (`pdftotext`, `pdfinfo`) via
subprocess — they are an OS dependency, not a Python package
(Debian/Ubuntu: `apt install poppler-utils`). pdf2image also relies on
poppler (`pdftoppm`) for rendering. If the binaries are missing, every
tool call fails soft to None and the flow degrades to render + OCR.
"""

import io
import logging
import subprocess
from typing import NamedTuple

from pdf2image import convert_from_bytes
from PIL import Image

from infra.ocr import ocr_from_images

logger = logging.getLogger(__name__)

PDF_MAGIC = b"%PDF"
MAX_PDF_PAGES = 20
MIN_TEXT_CHARS_PER_PAGE = 250
PDFINFO_TIMEOUT = 30
PDFTOTEXT_TIMEOUT = 60
RENDER_DPI = 150


class ReadResult(NamedTuple):
    text: str
    source: str
    pages: list[bytes]  # rendered pages on the OCR path; [] when pdftotext sufficed


def _run_pdf_tool(args: list[str], file_bytes: bytes, timeout: int) -> str | None:
    try:
        completed = subprocess.run(
            args, input=file_bytes, capture_output=True, timeout=timeout, check=False
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    else:
        if completed.returncode != 0:
            return None
        return completed.stdout.decode("utf-8", errors="replace")


def _page_count(file_bytes: bytes) -> int | None:
    output = _run_pdf_tool(["pdfinfo", "-"], file_bytes, PDFINFO_TIMEOUT)
    if output is None:
        return None
    for line in output.splitlines():
        if line.startswith("Pages:"):
            try:
                return int(line.split(":", 1)[1].strip())
            except ValueError:
                return None
    return None


def _pdf_text(file_bytes: bytes) -> str | None:
    return _run_pdf_tool(
        ["pdftotext", "-layout", "-", "-"], file_bytes, PDFTOTEXT_TIMEOUT
    )


def _is_sufficient(text: str, page_count: int | None) -> bool:
    if page_count is None or page_count < 1:
        return False
    return len(text) >= MIN_TEXT_CHARS_PER_PAGE * page_count


def _images_to_jpeg(images: list[Image.Image]) -> list[bytes]:
    encoded: list[bytes] = []
    for image in images:
        buffer = io.BytesIO()
        image.convert("RGB").save(buffer, format="JPEG")
        encoded.append(buffer.getvalue())
    return encoded


def file_to_jpeg(file_bytes: bytes) -> list[bytes]:
    if file_bytes.startswith(PDF_MAGIC):
        images = convert_from_bytes(file_bytes, last_page=MAX_PDF_PAGES, dpi=RENDER_DPI)
        return _images_to_jpeg(images)
    with Image.open(io.BytesIO(file_bytes)) as image:
        return _images_to_jpeg([image])


def read_text(file_bytes: bytes) -> ReadResult:
    """pdftotext first; render + RapidOCR fallback. Returns (text, source, pages)."""
    if file_bytes.startswith(PDF_MAGIC):
        pdf_result = _pdf_text(file_bytes)
        page_count = _page_count(file_bytes)
        if pdf_result is not None and _is_sufficient(pdf_result, page_count):
            return ReadResult(
                pdf_result,
                f"pdftotext, {page_count} pages (render+ocr skipped)",
                [],
            )
        if pdf_result is None or page_count is None:
            logger.info("pdftotext unavailable (poppler installed?) → ocr")
        else:
            logger.info(
                "pdftotext rejected — %d chars / %d pages → ocr",
                len(pdf_result),
                page_count,
            )
    pages = file_to_jpeg(file_bytes)
    if not pages:
        raise RuntimeError("Document produced no pages to read")
    ocr_texts = ocr_from_images(pages)
    text = "\n".join(ocr for ocr in ocr_texts if ocr)
    return ReadResult(text, f"ocr, {len(pages)} pages", pages)
