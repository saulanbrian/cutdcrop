import { useQueryClient } from "@tanstack/react-query"
import { Summary, SummaryRowWithQuiz } from "@/src/api/types/summary"
import { QuizListItem } from "@/src/api/types/quiz"
import { PageData } from "@/src/api/types/page-result"
import { toSummary } from "@/src/api/mappers/summary"
import { useRealtimeQuerySync } from "@/src/api/hooks/use-realtime-query-sync"
import { quizzesKey, summariesKey } from "./keys"
import {
  insertAtTop,
  mapInfiniteDataResult,
  removeRow,
  updateRow,
} from "./infinite-data"

export function useSummaryCache() {
  const queryClient = useQueryClient()

  function insert(summary: Summary) {
    queryClient.setQueryData<PageData<Summary>>(summariesKey, data => {
      if (!data) return
      if (mapInfiniteDataResult(data).some(row => row.id === summary.id)) return
      return insertAtTop(data, summary)
    })
  }

  function update(id: string, fields: Partial<Summary>) {
    queryClient.setQueryData<PageData<Summary>>(summariesKey, data => {
      if (!data) return
      return updateRow(data, id, fields)
    })
  }

  function removeById(id: string) {
    queryClient.setQueryData<PageData<Summary>>(summariesKey, data => {
      if (!data) return
      return removeRow(data, id)
    })
  }

  // Cross-list rule: a summary and its quiz go away together.
  function remove(summary: { id: string; quizId: string | null }) {
    removeById(summary.id)
    const quizId = summary.quizId
    if (quizId) {
      queryClient.setQueryData<PageData<QuizListItem>>(quizzesKey, data => {
        if (!data) return
        return removeRow(data, quizId)
      })
    }
  }

  function markError(id: string) {
    update(id, { status: "error" })
  }

  return { insert, update, remove, removeById, markError }
}

export function useSummaryRealtimeSync() {
  const cache = useSummaryCache()

  useRealtimeQuerySync<SummaryRowWithQuiz>({
    table: "summaries",
    handlers: {
      insert: row => cache.insert(toSummary(row)),
      update: row => cache.update(String(row.id), toSummary(row)),
      remove: cache.removeById,
    },
  })
}
