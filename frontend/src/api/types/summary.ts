import { Database } from "@/supabase/types/supabase.data.types";

export type SummaryRow = Database["public"]["Tables"]["summaries"]["Row"];

/** A summaries row with the optional `quizzes(id)` join. */
export type SummaryRowWithQuiz = SummaryRow & {
  quizzes?: { id: string } | null
}

export type Summary = SummaryRow & {
  quizId: string | null;
}

/** The fields the creation flow writes on a new summary row. */
export type InsertSummaryFields = Pick<Summary, "description" | "title"> & {
  document_url: string;
  cover_url: string | null;
}
