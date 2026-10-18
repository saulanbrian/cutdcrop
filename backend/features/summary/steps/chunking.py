"""Step ③ of the summary pipeline — extracted text in, token-sized chunks out.

Splits on page breaks (\\f) first, packs pages into ~3K-token pieces, and
hard-splits any single page that is itself too large. Fed by step ②
(text_extraction); chunks go to step ④ (text_simplify).
"""

from functools import lru_cache

import tiktoken

PAGE_SEPARATOR = "\f"
DEFAULT_MAX_CHUNK_TOKENS = 3_000


@lru_cache(maxsize=1)
def _encoding() -> tiktoken.Encoding:
    return tiktoken.get_encoding("o200k_base")


def _count_tokens(text: str) -> int:
    return len(_encoding().encode(text, disallowed_special=()))


def _split_on_pages(text: str) -> list[str]:
    pages = [page.strip() for page in text.split(PAGE_SEPARATOR)]
    return [page for page in pages if page]


def _hard_split(text: str, max_tokens: int) -> list[str]:
    tokens = _encoding().encode(text, disallowed_special=())
    return [
        _encoding().decode(tokens[start : start + max_tokens])
        for start in range(0, len(tokens), max_tokens)
    ]


def _split_oversized(text: str, max_tokens: int) -> list[str]:
    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    pieces: list[str] = []
    current: list[str] = []
    current_tokens = 0
    for paragraph in paragraphs:
        paragraph_tokens = _count_tokens(paragraph)
        if paragraph_tokens > max_tokens:
            if current:
                pieces.append("\n\n".join(current))
                current, current_tokens = [], 0
            pieces.extend(_hard_split(paragraph, max_tokens))
            continue
        if current and current_tokens + paragraph_tokens > max_tokens:
            pieces.append("\n\n".join(current))
            current, current_tokens = [], 0
        current.append(paragraph)
        current_tokens += paragraph_tokens
    if current:
        pieces.append("\n\n".join(current))
    return pieces


def _pack_blocks(pages: list[str], max_tokens: int) -> list[str]:
    chunks: list[str] = []
    current: list[str] = []
    current_tokens = 0
    for page in pages:
        page_tokens = _count_tokens(page)
        if page_tokens > max_tokens:
            if current:
                chunks.append("\n\n".join(current))
                current, current_tokens = [], 0
            chunks.extend(_split_oversized(page, max_tokens))
            continue
        if current and current_tokens + page_tokens > max_tokens:
            chunks.append("\n\n".join(current))
            current, current_tokens = [], 0
        current.append(page)
        current_tokens += page_tokens
    if current:
        chunks.append("\n\n".join(current))
    return chunks


def chunk_document(text: str, max_tokens: int = DEFAULT_MAX_CHUNK_TOKENS) -> list[str]:
    stripped = text.strip()
    if not stripped:
        return []
    if _count_tokens(stripped) <= max_tokens:
        return [stripped]
    return _pack_blocks(_split_on_pages(stripped), max_tokens)
