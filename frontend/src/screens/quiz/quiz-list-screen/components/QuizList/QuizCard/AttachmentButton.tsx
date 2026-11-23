import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { PressableScale, ThemedText } from "@/src/components/ui";
import { RootNavigatorParamList } from "@/src/navigation/types";
import { useQuiz } from "@/src/context/quiz/QuizContext";

export const AttachmentButton = () => {

  const { theme } = useUnistyles()
  const { ref: summaryId } = useQuiz()
  const navigation = useNavigation<NavigationProp<RootNavigatorParamList>>()

  const handlePress = useCallback(() => {
    navigation.navigate("Summary", {
      screen: "SummaryDetail",
      params: { id: summaryId }
    })
  }, [navigation, summaryId])

  return (
    <PressableScale
      accessibilityRole="button"
      haptic="selection"
      onPress={handlePress}
      style={styles.attachmentButton}
    >
      <Ionicons
        name={"open-outline"}
        size={theme.size.icon.sm}
        color={theme.colors.textSecondary}
      />
      <ThemedText variant="caption" tone="secondary">
        Summary
      </ThemedText>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  attachmentButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.xs,
    minHeight: theme.size.hit,
    borderRadius: theme.radius.md,
  }
}))
