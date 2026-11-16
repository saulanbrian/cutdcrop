import datetime
from enum import Enum
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class QuizStatus(str, Enum):
    PENDING = "pending"
    SUCCESS = "success"
    ERROR = "error"


class QuestionType(str, Enum):
    MULTIPLE_CHOICE = "multiple_choice"
    TRUE_OR_FALSE = "true_or_false"


class Option(BaseModel):
    """An answer choice. Position and row identity belong to the database."""

    model_config = ConfigDict(extra="forbid")

    value: str
    is_correct: bool = False


class Question(BaseModel):
    """A question plus its options. `position` is assigned on insert."""

    model_config = ConfigDict(extra="forbid")

    text: str
    type: QuestionType
    options: list[Option]


class QuizQuestions(BaseModel):
    """LLM response shape for one generation call."""

    model_config = ConfigDict(extra="forbid")

    questions: list[Question]


class Quiz(BaseModel):
    """A quizzes row; `questions` is populated only by QuizMaker.

    Identity is optional so a freshly generated quiz can exist before the row
    it will be written to has been read.
    """

    model_config = ConfigDict(from_attributes=True)

    id: UUID | None = None
    ref: UUID | None = None
    status: QuizStatus = QuizStatus.PENDING
    created_at: datetime.datetime | None = None
    questions: list[Question] = []
