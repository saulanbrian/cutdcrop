import { useCallback } from "react";
import { useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { requestSummary } from "@/src/api/server/summary";
import { updateSummary } from "@/src/api/services/summary";
import { Summary } from "@/src/api/types/summary";

type RetryButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function RetryButton({ summary, onDismiss }: RetryButtonProps) {
  const { theme } = useUnistyles();
  const { id, status } = summary;

  const handleRetry = useCallback(async () => {
    const updated = await updateSummary({
      id,
      fields: {
        status: "pending",
      },
    });
    requestSummary(updated.id).catch(() => {});
    onDismiss();
  }, [id, onDismiss]);

  return (
    <ActionTile onPress={handleRetry} disabled={status !== "error"}>
      <Ionicons
        name={"reload"}
        size={theme.size.icon.lg}
        color={theme.colors.warning}
      />
      <ThemedText tone="warning" variant="caption">
        Retry
      </ThemedText>
    </ActionTile>
  );
}

export default RetryButton;
