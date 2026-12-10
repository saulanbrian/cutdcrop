import {
  Quiz,
  QuizListItem,
  QuizListRow,
  QuizRowWithSummary,
  QuizWithQuestions,
  QuizWithQuestionsRow,
} from "@/src/api/types/quiz"

/** The only place that turns a quizzes row into a Quiz. */
export function toQuiz(row: QuizRowWithSummary): Quiz {
  const { summaries, ...quiz } = row
  return {
    ...quiz,
    content: quiz.content as Quiz["content"],
    summaryTitle: summaries.title,
  }
}

export function toQuizWithQuestions(
  row: QuizWithQuestionsRow,
): QuizWithQuestions {
  const { summaries, content, ...quiz } = row
  return { ...quiz, summaryTitle: summaries.title }
}

export function toQuizListItem(row: QuizListRow): QuizListItem {
  const { summaries, questions, responses, content, ...quiz } = row
  return {
    ...quiz,
    summaryTitle: summaries.title,
    questionCount: questions?.[0]?.count ?? 0,
    // score = latest attempt's score; null when never attempted.
    score: latestResponseScore(responses ?? []),
  }
}

function latestResponseScore(
  responses: { score: number; submitted_at: string }[],
): number | null {
  if (responses.length === 0) return null
  return responses.reduce((a, b) => (a.submitted_at >= b.submitted_at ? a : b))
    .score
}
