import { useState } from "react";
import ModalActionButton from "./ModalActionButton";
import { Ionicons } from "@expo/vector-icons";
import { ThemedAlert, ThemedText } from "@/src/components/ui";
import { useUnistyles } from "react-native-unistyles";
import { deleteSummary } from "@/src/api/services/summary";
import { useSummary } from "@/src/context/summary/SummaryContext";
import useQueryUpdater from "@/src/api/hooks/use-query-updater";
import { useMutation } from "@tanstack/react-query";
import { Summary } from "@/src/api/types/summary";
import { Quiz } from "@/src/api/types/quiz";
import { supabase } from "@/supabase/client";


type DeleteButtonProps = {
  modalDismissFn: () => void;
}

function DeleteButton({ modalDismissFn }: DeleteButtonProps) {

  const [alertVisible, setAlertVisible] = useState(false)
  const { theme } = useUnistyles()
  const { id, quizId, cover_url, document_url } = useSummary()
  const { removeDataFromInfiniteQuery } = useQueryUpdater<Quiz | Summary>()

  const {
    mutate,
    isPending,
  } = useMutation({
    mutationFn: async () => {
      const { data } = await deleteSummary(id)
      return data
    },
    onSuccess: () => {
      removeDataFromInfiniteQuery({
        id,
        queryKey: ["summaries"]
      })
      if (quizId) {
        removeDataFromInfiniteQuery({
          id: quizId,
          queryKey: ["quizzes"]
        })
      }
      setAlertVisible(false)
      modalDismissFn()
      const urls = [document_url]
      if (cover_url) {
        urls.push(cover_url)
      }
      supabase.storage
        .from("summary_bucket")
        .remove(urls)
    }
  })


  return (
    <>
      <ModalActionButton
        onPress={() => setAlertVisible(true)}
        disabled={isPending}
      >
        <Ionicons
          name={"trash-bin"}
          size={theme.size.icon.lg}
          color={theme.colors.danger}
        />
        <ThemedText
          variant="caption"
          tone="danger"
        >
          Delete
        </ThemedText>
      </ModalActionButton>
      <ThemedAlert
        visible={alertVisible}
        title={"Delete summary?"}
        text="This removes the summary, its PDF, and any quiz built from it."
        primaryAction={{
          title: "Delete",
          onDispatch: mutate,
          warning: true,
          isPending
        }}
        secondaryAction={{
          title: "Cancel",
          onDispatch: () => {
            setAlertVisible(false)
          }
        }}
      />
    </>
  )
}

export default DeleteButton
