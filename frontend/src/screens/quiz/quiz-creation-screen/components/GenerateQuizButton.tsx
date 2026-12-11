import { useQuizCache } from "@/src/api/cache/quiz";
import { createQuiz } from "@/src/api/server/quiz";
import { QuizListItem } from "@/src/api/types/quiz";
import { Summary } from "@/src/api/types/summary";
import { ActionButton, ActionButtonProps } from "@/src/components/ui";
import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

type GenerateQuizButtonProps = Omit<
  ActionButtonProps,
  "disabled" | "title" | "status"
> & {
  summary?: Summary;
  onCreated: () => void;
};

function GenerateQuizButton({
  summary,
  onCreated,
  ...props
}: GenerateQuizButtonProps) {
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
        text1: "couldn't generate quiz",
        text2: e.message,
      });
    },
    onSuccess: (quiz) => {
      quizCache.insert(quiz);
      onCreated();
    },
  });

  return (
    <ActionButton
      title={"Generate Quiz"}
      onPress={() => mutate()}
      status={status}
      disabled={!summary}
      {...props}
    />
  );
}

export default GenerateQuizButton;
