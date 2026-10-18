import io
import logging
import subprocess

import numpy as np
from PIL import Image
from rapidocr_onnxruntime import RapidOCR

_ocr = RapidOCR()

logger = logging.getLogger(__name__)

TESSERACT_FAST_CONFIG = "--oem 1 --psm 6 -c preserve_interword_spaces=1"
MAX_IMAGE_BYTES = 1_000_000  # 1MB


def _downscale_if_large(image_bytes: bytes) -> bytes:
    """Downscale image if larger than 1MB to fit OCR.space/API limits."""
    if len(image_bytes) <= MAX_IMAGE_BYTES:
        return image_bytes
    image = Image.open(io.BytesIO(image_bytes))
    # Scale down to fit under 1MB (roughly)
    factor = (MAX_IMAGE_BYTES / len(image_bytes)) ** 0.5
    new_size = (int(image.width * factor * 0.9), int(image.height * factor * 0.9))
    image = image.resize(new_size, Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    image.save(buf, format="JPEG", quality=85)
    return buf.getvalue()


def _tesseract_ocr(image_bytes: bytes) -> str:
    """Fast OCR via Tesseract (OEM 1 LSTM, PSM 6 single block)."""
    try:
        result = subprocess.run(
            ["tesseract", "stdin", "stdout", "--oem", "1", "--psm", "6", "-c", "preserve_interword_spaces=1"],
            input=image_bytes,
            capture_output=True,
            timeout=60,
        )
        if result.returncode != 0:
            raise RuntimeError(f"Tesseract failed: {result.stderr.decode('utf-8', errors='replace')}")
        return result.stdout.decode("utf-8", errors="replace").strip()
    except subprocess.TimeoutExpired:
        raise RuntimeError("Tesseract timed out")


def _rapidocr_ocr(image_bytes: bytes) -> str:
    """Fallback OCR via RapidOCR (server models)."""
    image = Image.open(io.BytesIO(image_bytes))
    result, _ = _ocr(np.array(image))
    if not result:
        return ""
    return "\n".join(item[1] for item in result)


def ocr_from_image(image_bytes: bytes) -> str:
    """OCR single image: Tesseract fast path -> RapidOCR fallback."""
    image_bytes = _downscale_if_large(image_bytes)
    try:
        return _tesseract_ocr(image_bytes)
    except Exception as e:
        logger.warning("Tesseract failed, falling back to RapidOCR: %s", e)
        return _rapidocr_ocr(image_bytes)


def ocr_from_images(images_bytes: list[bytes]) -> list[str]:
    return [ocr_from_image(img) for img in images_bytes]