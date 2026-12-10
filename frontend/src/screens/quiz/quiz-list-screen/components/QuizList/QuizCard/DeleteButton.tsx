import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useUnistyles } from "react-native-unistyles";
import { FontAwesome } from "@expo/vector-icons";
import { IconButton, ThemedAlert } from "@/src/components/ui";
import { deleteQuiz } from "@/src/api/services/quiz";
import { useQuizCache } from "@/src/api/cache/quiz";
import { useQuiz } from "@/src/context/quiz/QuizContext";

export const DeleteButton = () => {

  const { theme } = useUnistyles()
  const { id, ref: summaryId } = useQuiz()
  const [alertVisible, setAlertVisible] = useState(false)
  const quizCache = useQuizCache()

  const {
    mutate,
    isPending
  } = useMutation({
    mutationFn: async () => {
      await deleteQuiz(id)
    },
    onSuccess: () => {
      setAlertVisible(false)
      quizCache.remove({ id, ref: summaryId })
    }
  })

  return (
    <>
      <IconButton
        label="Delete quiz"
        disabled={isPending}
        onPress={() => {
          setAlertVisible(true)
        }}
      >
        <FontAwesome
          name={"trash-o"}
          size={theme.size.icon.md}
          color={theme.colors.danger}
        />
      </IconButton>
      <ThemedAlert
        title={"Delete quiz?"}
        text={"This permanently removes the quiz and its results."}
        primaryAction={{
          title: "Delete",
          warning: true,
          onDispatch: mutate,
          isPending: isPending
        }}
        secondaryAction={{
          title: "Cancel",
          onDispatch: () => {
            if (!isPending) {
              setAlertVisible(false)
            }
          }
        }}
        visible={alertVisible}
      />
    </>
  )
}
