import { useCallback } from "react";
import { useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { MainTabParamList } from "@/src/navigation/types";
import { QuizListItem } from "@/src/api/types/quiz";

type AttachmentButtonProps = {
  quiz: QuizListItem;
  onDismiss: () => void;
};

function AttachmentButton({ quiz, onDismiss }: AttachmentButtonProps) {
  const { theme } = useUnistyles();
  const { ref: summaryId } = quiz;
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();

  const handlePress = useCallback(() => {
    onDismiss();
    navigation.navigate("Summary", {
      screen: "SummaryDetail",
      params: { id: summaryId },
    });
  }, [navigation, onDismiss, summaryId]);

  return (
    <ActionTile onPress={handlePress}>
      <Ionicons
        name={"open-outline"}
        size={theme.size.icon.lg}
        color={theme.colors.primary}
      />
      <ThemedText variant="caption" tone="secondary">
        Summary
      </ThemedText>
    </ActionTile>
  );
}

export default AttachmentButton;
