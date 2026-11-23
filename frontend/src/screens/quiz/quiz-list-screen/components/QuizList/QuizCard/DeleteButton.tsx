import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useUnistyles } from "react-native-unistyles";
import { FontAwesome } from "@expo/vector-icons";
import { IconButton, ThemedAlert } from "@/src/components/ui";
import { deleteQuiz } from "@/src/api/services/quiz";
import useQueryUpdater from "@/src/api/hooks/use-query-updater";
import { Quiz } from "@/src/api/types/quiz";
import { Summary } from "@/src/api/types/summary";
import { useQuiz } from "@/src/context/quiz/QuizContext";

export const DeleteButton = () => {

  const { theme } = useUnistyles()
  const { id, ref: summaryId } = useQuiz()
  const [alertVisible, setAlertVisible] = useState(false)
  const { removeDataFromInfiniteQuery, updateDataFromInfiniteQuery } = useQueryUpdater<Quiz | Summary>()

  const {
    mutate,
    isPending
  } = useMutation({
    mutationFn: async () => {
      const { data, error } = await deleteQuiz(id)
      if (error) throw error
      return data
    },
    onSuccess: () => {
      setAlertVisible(false)
      removeDataFromInfiniteQuery({ id, queryKey: ["quizzes"] })
      updateDataFromInfiniteQuery({
        id: summaryId,
        queryKey: ["summaries"],
        updateFields: {
          quizId: null
        }
      })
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
