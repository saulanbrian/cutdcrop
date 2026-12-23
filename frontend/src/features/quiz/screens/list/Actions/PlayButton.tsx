import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { MaterialIcons } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { useRouter } from "expo-router";
import { QuizListItem } from "@/src/api/types/quiz";

type PlayButtonProps = {
  quiz: QuizListItem;
  onDismiss: () => void;
};

function PlayButton({ quiz, onDismiss }: PlayButtonProps) {
  const { theme } = useUnistyles();
  const { id, status } = quiz;
  const router = useRouter();

  const handlePress = useCallback(() => {
    if (status !== "success") return;
    onDismiss();
    router.navigate({ pathname: "/quiz/play/[id]", params: { id } });
  }, [id, onDismiss, router, status]);

  return (
    <ActionTile
      disabled={status !== "success"}
      onPress={handlePress}
      style={styles.button}
    >
      <MaterialIcons
        name="play-arrow"
        color={theme.colors.onPrimary}
        size={theme.size.icon.md}
      />
      <ThemedText variant="caption" tone="onAccent">
        Start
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

export default PlayButton;
