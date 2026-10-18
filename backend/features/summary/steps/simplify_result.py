from pydantic import BaseModel


class SummaryExtraction(BaseModel):
    needs_vision: bool = False
    reason: str | None = None
    content: str | None = None


def clean_markdown(raw: str) -> str:
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("\n", 1)[1]
        cleaned = cleaned.rsplit("```", 1)[0]
    return cleaned.strip()
