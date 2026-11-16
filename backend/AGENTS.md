# AGENTS.md — backend (`backend/`)

FastAPI backend. Structure and conventions follow https://github.com/saulanbrian/expense-tracker-server (the guideline repo). The pre-FastAPI Django backend is preserved by the git tag `archive/django-backend`.

## Folder structure

```
backend/
├── main.py                 # FastAPI entry point (CORS, lifespan → arq pool on app.state)
├── config/                 # App configuration
│   └── env.py              # require_env() — guarded env access (dotenv loaded here)
├── domain/                 # Pydantic models, shared schemas (no business logic)
│   └── schemas.py
├── infra/                  # External service clients
│   ├── db.py               # supabase-py clients (lazy, call-time guard):
│   │                       #   supabase_client() = publishable key (reads)
│   │                       #   supabase_admin_client() = service key (writes, bypasses RLS)
│   ├── llm.py              # provider client factories (groq / gemini / openrouter)
│   ├── llm_pool.py         # Redis-backed model availability (busy-key pool, fail-open)
│   ├── ocr.py              # RapidOCR wrapper
│   ├── worker.py           # ARQ WorkerSettings (registers every background task)
│   └── providers/          # one file per LLM provider + fallback chains
│       ├── __init__.py     # call_llm() + TEXT_FALLBACK_CHAIN + VISION_FALLBACK_CHAIN
│       ├── models.py       # ModelConfig dataclass
│       ├── utils.py        # _strip_markdown_json
│       ├── groq.py         # _call_groq
│       ├── gemini.py       # _call_gemini
│       └── openrouter.py   # _call_openrouter
├── services/               # Database / storage operations, one file per resource
│   ├── summaries.py        # get_summary, update_summary
│   ├── quizzes.py          # get_quiz, get_or_create_quiz, update_quiz_status, save_questions
│   └── summary_bucket.py   # download_document (storage bucket)
├── features/               # Feature modules (routes + background tasks)
│   └── <feature>/
│       ├── router.py       # FastAPI router
│       ├── task.py         # background task(s) + Supabase-aware subclass
│       ├── models.py       # feature-only Pydantic models (quiz: Question/Option/Quiz)
│       ├── summarizer.py   # feature orchestrator (class + decision tree) — `quizmaker.py` for quiz
│       ├── steps/          # pipeline steps, one file per concern (see below)
│       └── prompts/        # LLM prompt files (*.txt)
├── main.py · Procfile · start.sh · requirements.txt · pyrightconfig.json
```

## Rules

### Dependency direction (top-down only)

```
features/ → services/ → infra/ → domain/
```

- `features/` depends on `services/` and `infra/`
- `services/` depends on `infra/` and `domain/`
- `infra/` depends on `domain/`
- `domain/` depends on nothing

Never import upward — with **one** sanctioned exception: `infra/worker.py` imports the task functions from `features/` (it is the composition point where the worker is wired up; same as the guideline repo).

### Endpoint contract (frontend-frozen)

The frontend (`frontend/src/api/server/*.ts`) asserts these exact paths, payloads and status codes — changing any of them breaks the app:

| Method | Path                 | Body               | Success | Response |
|--------|----------------------|--------------------|---------|----------|
| POST   | `summary/request_summary` | `{id}`        | **202** | `{"data": "summary for <id> is being processed"}` |
| POST   | `quiz/generate_quiz`     | `{summary_id}` | **200** | `{"success": "<message>: <quiz_id>", "quiz_id": "<quiz_id>"}` |

The quiz endpoint **creates the quiz row itself** — the frontend never inserts
into `quizzes` — and is **idempotent**: `services.get_or_create_quiz` returns
the summary's existing quiz instead of erroring, so a repeat POST answers 200
with the same `quiz_id` and enqueues nothing (the job runs only when the row was
just created). Errors on top of 422: **404** unknown summary, **409** summary
has no content yet, **503** the job could not be enqueued (the row is marked
`error` first, so it is never left `pending`).

Invalid/missing body → FastAPI **422** (automatic Pydantic validation).

### Background jobs (arq + redis)

- A task is `async def <name>(ctx: dict[str, Any], ...) -> ...` in `features/<feature>/task.py`.
- Routers enqueue with `await request.app.state.arq_redis.enqueue_job("<name>", ...)`.
- Every task must be registered in `infra/worker.py` → `WorkerSettings.functions`.
- Run the worker with `arq infra.worker.WorkerSettings` (add `--burst` to drain and exit).
- Full local stack: `./start.sh` (redis + uvicorn on :8000 + worker).

### LLM providers

- One file per provider in `infra/providers/`, each exposing a single function:
  `_call_openrouter(config, messages, response_format) -> T` (same for
  `gemini`, `groq`).
- Shared entry point: `call_llm(response_format, messages, chain=None)` in
  `infra/providers/__init__.py` — walks the chain, `logger.warning` per failure,
  `RuntimeError` if every model fails; returns `(result, winning_model)` so
  callers can stick to the model that worked.
- Chains live next to `call_llm`: `TEXT_FALLBACK_CHAIN` (Groq → Gemini),
  `VISION_FALLBACK_CHAIN` (Gemini → Groq → OpenRouter free) — chain
  membership is what declares a model vision-capable.
- Clients are **lazy** (`infra/llm.py`, `@lru_cache` factories that call
  `require_env`): the app boots with blank keys and fails clearly at call time.
- Structured outputs only: every provider validates into a Pydantic model
  (`response_format: type[T]`).

### Summarizer object (feature pattern)

`features/summary/summarizer.py` defines the shape to copy for future features:

- The class takes a **document URL in, Markdown out** (`run() -> str`).
- The only supabase touch in the base class is the initial storage download;
  steps are private methods (`_download_document`, `_read_text`, `_extract`).
- **Processing logic lives in `steps/`** — pure functions, one file per step,
  never import the class. `summarizer.py` → `steps/` only, no cycles:
  `text_extraction.py` (file → words) → `chunking.py` (words → token pieces) →
  `text_simplify.py` (pieces → Markdown via TEXT chain, sticky model) /
  `vision_simplify.py` (page images → Markdown via VISION chain, batched);
  `simplify_result.py` holds the shared `SummaryExtraction` schema +
  `clean_markdown`.
- **One-level methods**: `run()` is level 0; the only other methods are its
  two stages (`_download_document`, `_extract`) plus the `read_text` step,
  all called directly by `run`. Shared helpers are module functions declared
  above the class; lazily cached derived data is `@cached_property`, never a
  helper method. Properties are read-only nouns, no setters.
- **Text-first extraction**: the sequence lives in `steps/text_extraction.py`'s
  entry `read_text` — `pdftotext` when the PDF yields ≥ 250 chars/page (no
  render), else render (`MAX_PDF_PAGES`, `RENDER_DPI`) + RapidOCR
  (`infra/ocr.py`). It returns `(text, source, pages)`; the rendered pages are
  reused by the vision pass (`jpeg_pages` property) — one render per document
  even when both paths run.
- Supabase persistence lives in the subclass **`run()` override**
  (`SupabaseSummarizer` in `task.py`): writes PENDING before the work,
  SUCCESS + content after, and ERROR + `raise` on failure. The base class
  never touches the database beyond the initial download.
- On failure `run()` **re-raises**; `summary_task` catches and
  `logger.exception`s. Never swallow errors inside steps.
- Text-first, vision only when needed: `_extract` tries `simplify_chunks`
  (`SummaryExtraction {content}`); if no chunk produced content it falls back
  to `simplify_pages` (base64 page images, one call per page), then to the raw
  extracted text.
- Prompts are files in `features/<feature>/prompts/*.txt`, loaded via
  `Path(__file__).parent` — never inline strings.

### QuizMaker object (quiz feature pattern)

`features/quiz/quizmaker.py` is the second instance of the same shape, and the
one to copy for "text in, structured model out" features:

- `QuizMaker(text, question_count=None).run() -> Quiz`. The base class never
  touches the database; `SupabaseQuizMaker` in `task.py` overrides `run()` to
  write PENDING, `save_questions(...)`, then SUCCESS (ERROR + `raise` on
  failure) — same contract as `SupabaseSummarizer`.
- The **router** owns row creation: it validates the summary (exists, has
  content) and calls `services.get_or_create_quiz` before enqueuing
  `quiz_task(quiz_id)`. `task.py` therefore stays keyed on `quiz_id` and only
  resolves the text through `quizzes.ref` → `summaries.content`. A repeat
  request for the same summary returns the existing quiz, not a new one —
  `uq_quizzes_ref` is the hard guarantee.
- Feature-only models live in `features/<feature>/models.py` (not `domain/`):
  `Option`, `Question`, `Quiz`, plus `QuizQuestions` — the last one is only the
  `call_llm` `response_format`, kept separate so the LLM is never asked for ids
  or `position`. Identity and ordering are the database's job.
- `steps/` is two pure-ish steps: `generate.py` (one `call_llm` on
  `TEXT_FALLBACK_CHAIN`, input capped by `MAX_INPUT_CHARS`) → `validate.py`
  (shape rules only: option bounds, exactly one correct answer, `MAX_QUESTIONS`
  cap). Question uniqueness is the **prompt's** job, not a filter —
  `validate.py` has no I/O.
- `question_count=None` means "as many distinct questions as the text
  supports"; the prompt carries the count, `validate` enforces it.
- Writes need `supabase_admin_client()` (service key): `questions`/`options`
  have owner-only RLS policies, so the publishable key cannot insert into them.

### One function per concern

Each function does exactly one thing. Helpers are defined above the functions that call them and prefixed with `_`.

### Type hints on public functions

Public functions get full type hints. Internal helpers may use `Any` for complex types.

### Typed shared state

Use dataclasses (in `domain/schemas.py`), not dicts, for state threaded through several calls.

### Logging

Use `logger.exception()` for errors. Never `traceback.print_exc()` or bare `print()` outside of temporary tasks.

### Naming

- Files: `snake_case.py` (`router.py`, `task.py`, one file per table in `services/`)
- Functions / variables: `snake_case`
- Private helpers: `_leading_underscore`
- Constants: `UPPER_SNAKE_CASE`
- Classes: `PascalCase`

## Verification

System dependency: `poppler-utils` (`pdftotext`, `pdfinfo`, `pdftoppm` via
pdf2image) — `apt install poppler-utils`. Not pip-installable; if missing,
text extraction fails soft to the render + OCR path.

Environment: `SUPABASE_URL`, `SUPABASE_KEY` (publishable — reads) and
`SUPABASE_SERVICE_KEY` (secret — all server-side writes; `questions` and
`options` are RLS-protected, so the publishable key is rejected there).

```sh
cd backend
python -m compileall -q .
mypy --ignore-missing-imports main.py features infra services config     # must be clean
uvicorn main:app --port 8000                                  # then curl the two endpoints
arq infra.worker.WorkerSettings --burst                       # tasks run, jobs drain
```
