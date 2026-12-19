import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { useRouter } from "expo-router";
import { Summary } from "@/src/api/types/summary";

type OpenButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function OpenButton({ summary, onDismiss }: OpenButtonProps) {
  const router = useRouter();
  const { theme } = useUnistyles();
  const { id } = summary;

  const handleOpen = useCallback(() => {
    router.navigate({ pathname: "/summary/[id]", params: { id } });
    onDismiss();
  }, [id, onDismiss, router]);

  return (
    <ActionTile onPress={handleOpen} style={styles.button}>
      <Ionicons
        name={"open-outline"}
        color={theme.colors.onPrimary}
        size={theme.size.icon.lg}
      />
      <ThemedText variant="caption" tone="onAccent">
        Read
      </ThemedText>
    </ActionTile>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    flexDirection: "row",
    flexGrow: 1,
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    gap: theme.space.sm,
  },
}));

export default OpenButton;
