import { Summary, SummaryRowWithQuiz } from "@/src/api/types/summary"

/** The only place that turns a summaries row into a Summary. */
export function toSummary(row: SummaryRowWithQuiz): Summary {
  const { quizzes, ...base } = row
  return { ...base, quizId: quizzes?.id ?? null }
}
