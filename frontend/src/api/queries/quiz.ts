import {
  useQuery,
  useSuspenseInfiniteQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { PageResult } from "@/src/api/types/page-result";
import { Quiz, QuizListItem, QuizWithQuestions, ResponseWithAnswers } from "@/src/api/types/quiz";
import { getLatestResponse, getQuizzes, getQuiz, getQuizBySummaryId } from "@/src/api/services/quiz";
import { quizzesKey } from "@/src/api/cache/keys";

export const useGetInfiniteQuiz = () => {
  return useSuspenseInfiniteQuery<PageResult<QuizListItem>>({
    queryKey: quizzesKey,
    queryFn: async ({ pageParam: page }) => {
      const data = await getQuizzes({ page: page as number });
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => lastPage.next,
    // quizzes are generated in the background, so poll while one is pending
    refetchInterval: (query) =>
      query.state.data?.pages.some((page) =>
        page.results.some((quiz) => quiz.status === "pending"),
      )
        ? 3000
        : false,
  });
};

export const useGetQuizBySummaryId = (summaryId: string) => {
  return useQuery<Quiz>({
    queryKey: ["summary", summaryId, "quiz"],
    queryFn: async () => await getQuizBySummaryId(summaryId),
  });
};

export const useGetQuiz = (id: string) => {
  return useSuspenseQuery<QuizWithQuestions>({
    queryKey: ["quiz", id],
    queryFn: async () => await getQuiz(id),
  });
};

export const useGetLatestResponse = (quizId: string) => {
  return useSuspenseQuery<ResponseWithAnswers | null>({
    queryKey: ["quiz", quizId, "latest-response"],
    queryFn: async () => {
      return await getLatestResponse(quizId);
    },
  });
};
