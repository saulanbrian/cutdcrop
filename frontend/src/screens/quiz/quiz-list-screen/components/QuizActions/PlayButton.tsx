import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { QuizStackParamList } from "@/src/navigation/quiz/types";
import { QuizListItem } from "@/src/api/types/quiz";

type PlayButtonProps = {
  quiz: QuizListItem;
  onDismiss: () => void;
};

function PlayButton({ quiz, onDismiss }: PlayButtonProps) {
  const { theme } = useUnistyles();
  const { id, status } = quiz;
  const navigation = useNavigation<NavigationProp<QuizStackParamList>>();

  const handlePress = useCallback(() => {
    if (status !== "success") return;
    onDismiss();
    navigation.navigate("QuizPlayScreen", { id });
  }, [id, navigation, onDismiss, status]);

  return (
    <ActionTile
      disabled={status !== "success"}
      onPress={handlePress}
      style={styles.button}
    >
      <Ionicons
        name={"play"}
        color={theme.colors.onPrimary}
        size={theme.size.icon.lg}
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
