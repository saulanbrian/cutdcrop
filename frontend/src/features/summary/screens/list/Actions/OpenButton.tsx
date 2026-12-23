import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { MaterialIcons } from "@expo/vector-icons";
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
      <MaterialIcons
        name="menu-book"
        color={theme.colors.onSecondary}
        size={theme.size.icon.inline}
      />
      <ThemedText variant="labelMd" tone="onSecondary">
        Read Summary
      </ThemedText>
    </ActionTile>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    flexDirection: "row",
    flexGrow: 1,
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
    gap: theme.space.xs,
    paddingVertical: theme.space.sm,
    borderWidth: 0,
  },
}));

export default OpenButton;
