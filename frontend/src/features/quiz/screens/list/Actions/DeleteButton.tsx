import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useUnistyles } from "react-native-unistyles";
import { MaterialIcons } from "@expo/vector-icons";
import { ActionTile, ThemedAlert, ThemedText } from "@/src/components/ui";
import { deleteQuiz } from "@/src/api/services/quiz";
import { useQuizCache } from "@/src/api/cache/quiz";
import { QuizListItem } from "@/src/api/types/quiz";

type DeleteButtonProps = {
  quiz: QuizListItem;
  onDismiss: () => void;
};

function DeleteButton({ quiz, onDismiss }: DeleteButtonProps) {
  const { theme } = useUnistyles();
  const { id, ref: summaryId } = quiz;
  const [alertVisible, setAlertVisible] = useState(false);
  const quizCache = useQuizCache();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await deleteQuiz(id);
    },
    onSuccess: () => {
      quizCache.remove({ id, ref: summaryId });
      setAlertVisible(false);
      onDismiss();
    },
  });

  return (
    <>
      <ActionTile
        disabled={isPending}
        onPress={() => {
          setAlertVisible(true);
        }}
      >
        <MaterialIcons
          name="delete-outline"
          size={theme.size.icon.md}
          color={theme.colors.error}
        />
        <ThemedText variant="caption" tone="danger">
          Delete
        </ThemedText>
      </ActionTile>
      <ThemedAlert
        visible={alertVisible}
        title={"Delete quiz?"}
        text={"This permanently removes the quiz and its results."}
        primaryAction={{
          title: "Delete",
          warning: true,
          onDispatch: mutate,
          isPending,
        }}
        secondaryAction={{
          title: "Cancel",
          onDispatch: () => {
            if (!isPending) {
              setAlertVisible(false);
            }
          },
        }}
      />
    </>
  );
}

export default DeleteButton;
