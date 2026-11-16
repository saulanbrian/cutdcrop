from typing import Any, cast

from postgrest.exceptions import APIError

from features.quiz.models import Question, Quiz, QuizStatus
from infra.db import supabase_admin_client, supabase_client


def get_quiz(quiz_id: str) -> Quiz | None:
    response = (
        supabase_client()
        .table("quizzes")
        .select("*")
        .eq("id", quiz_id)
        .limit(1)
        .execute()
    )
    if not response.data:
        return None
    return Quiz.model_validate(response.data[0])


def get_quiz_by_ref(summary_id: str) -> Quiz | None:
    response = (
        supabase_client()
        .table("quizzes")
        .select("*")
        .eq("ref", summary_id)
        .limit(1)
        .execute()
    )
    if not response.data:
        return None
    return Quiz.model_validate(response.data[0])


def create_quiz(summary_id: str) -> Quiz:
    """Insert the pending quiz row for a summary.

    `uq_quizzes_ref` guarantees one quiz per summary; `get_or_create_quiz` is
    where that constraint becomes an idempotent lookup.
    """
    response = (
        supabase_admin_client()
        .table("quizzes")
        .insert({"ref": summary_id})
        .select("*")
        .execute()
    )
    if not response.data:
        raise RuntimeError(f"failed to create a quiz for summary {summary_id}")
    return Quiz.model_validate(response.data[0])


def get_or_create_quiz(summary_id: str) -> tuple[Quiz, bool]:
    """The summary's quiz and whether this call created it.

    Idempotent by design: `uq_quizzes_ref` turns a concurrent second insert
    into a lookup instead of an error.
    """
    existing = get_quiz_by_ref(summary_id)
    if existing is not None:
        return existing, False
    try:
        return create_quiz(summary_id), True
    except APIError as error:
        if error.code != "23505":  # not the quizzes.ref unique violation
            raise
        return cast(Quiz, get_quiz_by_ref(summary_id)), False


def update_quiz_status(quiz_id: str, status: QuizStatus) -> None:
    supabase_admin_client().table("quizzes").update({"status": status.value}).eq(
        "id", quiz_id
    ).execute()


def save_questions(quiz_id: str, questions: list[Question]) -> None:
    """Replace every question of a quiz with `questions`.

    Deleting first makes a re-run idempotent and lets the questions FK
    cascade clear the old options.
    """
    client = supabase_admin_client()
    client.table("questions").delete().eq("quiz_id", quiz_id).execute()

    question_rows = [
        {
            "quiz_id": quiz_id,
            "text": question.text,
            "type": question.type.value,
            "position": position,
        }
        for position, question in enumerate(questions)
    ]
    inserted = cast(
        list[dict[str, Any]],
        client.table("questions").insert(question_rows).execute().data or [],
    )
    if not inserted:
        raise RuntimeError(f"no questions were inserted for quiz {quiz_id}")

    id_by_position = {int(row["position"]): str(row["id"]) for row in inserted}
    option_rows: list[dict[str, Any]] = [
        {
            "question_id": id_by_position[position],
            "value": option.value,
            "is_correct": option.is_correct,
        }
        for position, question in enumerate(questions)
        for option in question.options
    ]
    if option_rows:
        client.table("options").insert(option_rows).execute()
