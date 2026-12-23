import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemedButton } from "@/src/components/ui";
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
      fields: { status: "pending" },
    });
    requestSummary(updated.id).catch(() => {});
    onDismiss();
  }, [id, onDismiss]);

  return (
    <ThemedButton
      variant="destructive"
      onPress={handleRetry}
      disabled={status !== "error"}
      textVariant="labelMd"
      icon={
        <MaterialIcons
          name="refresh"
          size={theme.size.icon.inline}
          color={theme.colors.onError}
        />
      }
      title="Retry"
      style={styles.button}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    flex: 1,
    height: theme.size.cardIcon,
    minHeight: theme.size.cardIcon,
    maxHeight: theme.size.cardIcon,
    gap: theme.space.xs,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: theme.space.md,
    paddingRight: theme.space.md,
    borderRadius: theme.radius.card,
  },
}));

export default RetryButton;
