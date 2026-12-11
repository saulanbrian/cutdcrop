import { supabase } from "@/supabase/client";
import { InsertSummaryFields, Summary } from "@/src/api/types/summary";
import { getUserIdAsync } from "./auth";
import { PageResult } from "@/src/api/types/page-result";
import { toSummary } from "@/src/api/mappers/summary";
import { fetchPage } from "./paging";

export async function getSummaries({
  page,
}: {
  page: number
}): Promise<PageResult<Summary>> {
  const userId = await getUserIdAsync()

  const { results, next } = await fetchPage(
    ({ from, to }) =>
      supabase
        .from("summaries")
        .select("*, quizzes(id)")
        .filter("owner", "eq", userId)
        .order("created_at", { ascending: false })
        .range(from, to),
    page,
  )

  return { results: results.map(toSummary), next }
}

export async function getSummary(id: string): Promise<Summary> {
  const { data, error } = await supabase
    .from("summaries")
    .select("*, quizzes(id)")
    .eq("id", id)
    .single()

  if (error) throw error

  return toSummary(data)
}

export async function insertSummary(fields: InsertSummaryFields): Promise<Summary> {

  const userId = await getUserIdAsync()

  const { data: summary, error: summaryError } = await supabase
    .from("summaries")
    .insert({
      owner: userId,
      ...fields
    })
    .select()
    .single()

  if (summaryError || !summary) {
    throw summaryError ?? new Error("an error has occured")
  }

  return toSummary(summary)

}

export async function updateSummary({
  id,
  fields
}: {
  id: string;
  fields: Partial<Summary>
}): Promise<Summary> {
  const { data, error } = await supabase
    .from("summaries")
    .update(fields)
    .eq("id", id)
    .select()
    .single()

  if (error) throw error

  return toSummary(data)
}

export async function deleteSummary(id: string) {
  const { error } = await supabase.from("summaries")
    .delete()
    .eq("id", id)

  if (error) throw error
}

export async function markSummaryError(id: string) {
  const { error } = await supabase
    .from("summaries")
    .update({ status: "error" })
    .eq("id", id)

  if (error) throw error
}
