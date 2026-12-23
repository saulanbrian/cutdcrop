import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/supabase/client";
import { deleteSummary } from "@/src/api/services/summary";
import { useSummaryCache } from "@/src/api/cache/summary";
import { Summary } from "@/src/api/types/summary";
import { ThemedAlert } from "@/src/components/ui";
import IconActionButton from "./IconActionButton";

type DeleteButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function DeleteButton({ summary, onDismiss }: DeleteButtonProps) {
  const [alertVisible, setAlertVisible] = useState(false);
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
      <IconActionButton
        icon="delete-outline"
        label="Delete summary"
        tone="danger"
        border={summary.status === "error" ? "none" : "default"}
        disabled={isPending}
        onPress={() => setAlertVisible(true)}
      />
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
