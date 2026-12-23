import { useQueryClient } from "@tanstack/react-query";
import { QuizListItem, QuizRow } from "@/src/api/types/quiz";
import { Summary } from "@/src/api/types/summary";
import { PageData } from "@/src/api/types/page-result";
import { useRealtimeQuerySync } from "@/src/api/hooks/use-realtime-query-sync";
import { quizzesKey, summariesKey } from "./keys";
import {
  insertAtTop,
  mapInfiniteDataResult,
  removeRow,
  updateRow,
} from "./infinite-data";

export function useQuizCache() {
  const queryClient = useQueryClient();

  function insert(quiz: QuizListItem) {
    queryClient.setQueryData<PageData<QuizListItem>>(quizzesKey, (data) => {
      if (!data) return;
      if (mapInfiniteDataResult(data).some((row) => row.id === quiz.id)) return;
      return insertAtTop(data, quiz);
    });
    // Cross-list rule: a new quiz claims its summary so quiz creation won't re-offer it.
    linkSummaryQuiz(quiz.id, quiz.ref);
  }

  function linkSummaryQuiz(quizId: string, summaryId: string) {
    queryClient.setQueryData<PageData<Summary>>(summariesKey, (data) => {
      if (!data) return;
      return updateRow(data, summaryId, { quizId });
    });
  }

  function update(id: string, fields: Partial<QuizListItem>) {
    queryClient.setQueryData<PageData<QuizListItem>>(quizzesKey, (data) => {
      if (!data) return;
      return updateRow(data, id, fields);
    });
  }

  function removeById(id: string) {
    queryClient.setQueryData<PageData<QuizListItem>>(quizzesKey, (data) => {
      if (!data) return;
      return removeRow(data, id);
    });
  }

  // Cross-list rule: deleted quiz must delete quiz_id in cached summaries
  function remove(quiz: { id: string; ref: string }) {
    removeById(quiz.id);
    queryClient.setQueryData<PageData<Summary>>(summariesKey, (data) => {
      if (!data) return;
      return updateRow(data, quiz.ref, { quizId: null });
    });
  }

  return { insert, update, remove, removeById, linkSummaryQuiz };
}

export function useQuizRealtimeSync() {
  const cache = useQuizCache();

  useRealtimeQuerySync<QuizRow>({
    table: "quizzes",
    handlers: {
      insert: (row) => cache.linkSummaryQuiz(String(row.id), row.ref),
      update: (row) => {
        cache.update(String(row.id), row);
        cache.linkSummaryQuiz(String(row.id), row.ref);
      },
      remove: cache.removeById,
    },
  });
}
