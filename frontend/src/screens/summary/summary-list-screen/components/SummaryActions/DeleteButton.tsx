import { useState } from "react";
import { useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { ActionTile, ThemedAlert, ThemedText } from "@/src/components/ui";
import { deleteSummary } from "@/src/api/services/summary";
import { useSummaryCache } from "@/src/api/cache/summary";
import { Summary } from "@/src/api/types/summary";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/supabase/client";

type DeleteButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function DeleteButton({ summary, onDismiss }: DeleteButtonProps) {
  const [alertVisible, setAlertVisible] = useState(false);
  const { theme } = useUnistyles();
  const { id, quizId, cover_url, document_url } = summary;
  const summaryCache = useSummaryCache();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await deleteSummary(id);
    },
    onSuccess: () => {
      summaryCache.remove({ id, quizId });
      setAlertVisible(false);
      onDismiss();
      const urls = [document_url];
      if (cover_url) {
        urls.push(cover_url);
      }
      supabase.storage.from("summary_bucket").remove(urls);
    },
  });

  return (
    <>
      <ActionTile onPress={() => setAlertVisible(true)} disabled={isPending}>
        <Ionicons
          name={"trash-bin"}
          size={theme.size.icon.lg}
          color={theme.colors.danger}
        />
        <ThemedText variant="caption" tone="danger">
          Delete
        </ThemedText>
      </ActionTile>
      <ThemedAlert
        visible={alertVisible}
        title={"Delete summary?"}
        text="This removes the summary, its PDF, and any quiz built from it."
        primaryAction={{
          title: "Delete",
          onDispatch: mutate,
          warning: true,
          isPending,
        }}
        secondaryAction={{
          title: "Cancel",
          onDispatch: () => {
            setAlertVisible(false);
          },
        }}
      />
    </>
  );
}

export default DeleteButton;
