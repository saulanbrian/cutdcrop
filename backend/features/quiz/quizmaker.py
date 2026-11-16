"""Source text → quiz. The pipeline, in order:

  ① generate   steps/generate.py   (LLM text chain, structured output)
  ② validate   steps/validate.py   (shape rules)

Status writes and question inserts live in task.py (SupabaseQuizMaker.run).
"""

import logging
from pathlib import Path

from features.quiz.models import Question, Quiz
from features.quiz.steps.generate import generate_questions
from features.quiz.steps.validate import clean_questions

PROMPT_PATH = Path(__file__).parent / "prompts" / "generate_quiz.txt"

logger = logging.getLogger(__name__)


class QuizMaker:
    """Takes source text and returns a quiz built from it.

    The class never touches the database: persistence lives in the
    SupabaseQuizMaker subclass — see task.py.
    """

    def __init__(self, text: str, question_count: int | None = None) -> None:
        self.text = text
        self.question_count = question_count

    def _generate(self) -> list[Question]:
        prompt = PROMPT_PATH.read_text()
        generated = generate_questions(prompt, self.text, self.question_count)
        questions = clean_questions(generated.questions, self.question_count)
        if not questions:
            raise RuntimeError("Generation produced no usable questions")
        return questions

    def run(self) -> Quiz:
        questions = self._generate()
        logger.info("quiz generated with %d question(s)", len(questions))
        return Quiz(questions=questions)
