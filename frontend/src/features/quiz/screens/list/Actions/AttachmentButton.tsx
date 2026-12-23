import { useCallback } from "react";
import { useUnistyles } from "react-native-unistyles";
import { MaterialIcons } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { useRouter } from "expo-router";
import { QuizListItem } from "@/src/api/types/quiz";

type AttachmentButtonProps = {
  quiz: QuizListItem;
  onDismiss: () => void;
};

function AttachmentButton({ quiz, onDismiss }: AttachmentButtonProps) {
  const { theme } = useUnistyles();
  const { ref: summaryId } = quiz;
  const router = useRouter();

  const handlePress = useCallback(() => {
    onDismiss();
    router.navigate({ pathname: "/summary/[id]", params: { id: summaryId } });
  }, [onDismiss, router, summaryId]);

  return (
    <ActionTile onPress={handlePress}>
      <MaterialIcons
        name="open-in-new"
        size={theme.size.icon.md}
        color={theme.colors.primary}
      />
      <ThemedText variant="caption" tone="secondary">
        Summary
      </ThemedText>
    </ActionTile>
  );
}

export default AttachmentButton;
