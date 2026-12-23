import { useQuizCache } from "@/src/api/cache/quiz";
import { createQuiz } from "@/src/api/server/quiz";
import { QuizListItem } from "@/src/api/types/quiz";
import { Summary } from "@/src/api/types/summary";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";
import Toast from "react-native-toast-message";

type UseCreateQuizArgs = {
  summary?: Summary;
  onCreated: () => void;
};

export function useCreateQuiz({ summary, onCreated }: UseCreateQuizArgs) {
  const quizCache = useQuizCache();

  const { status, mutate } = useMutation<QuizListItem>({
    mutationFn: async () => {
      if (!summary) {
        throw new Error("No selected Summary");
      }
      // the backend creates the quiz row and generates the questions async
      const quizId = await createQuiz(summary.id);
      return {
        id: quizId,
        ref: summary.id,
        status: "pending",
        created_at: new Date().toISOString(),
        summaryTitle: summary.title,
        questionCount: 0,
        score: null,
      };
    },
    onError: (e) => {
      Toast.show({
        type: "error",
        text1: "Couldn't generate quiz",
        text2: e.message,
      });
    },
    onSuccess: (quiz) => {
      quizCache.insert(quiz);
      onCreated();
    },
  });

  const generate = useCallback(() => {
    if (summary) mutate();
  }, [mutate, summary]);

  return { status, generate };
}
