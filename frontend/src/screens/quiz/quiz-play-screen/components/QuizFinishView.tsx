import { ThemedButton, ThemedScreen, ThemedText } from "@/src/components/ui";
import { QuizNavigationProp } from "@/src/navigation/quiz/types";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import {
  runOnJS,
  SharedValue,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { StyleSheet } from "react-native-unistyles";

type QuizFinishViewProps = {
  score: number;
  numberOfQuestions: number;
  id: string;
  isSaving: boolean;
}

function QuizFinishView({
  score: finalScore,
  numberOfQuestions,
  id,
  isSaving
}: QuizFinishViewProps) {

  const navigation = useNavigation<QuizNavigationProp>()
  const score = useSharedValue(0)

  useEffect(() => {
    score.value = withTiming(finalScore, { duration: 1500 })
  }, [finalScore, score])

  useEffect(() => {
    void Haptics.notificationAsync(
      finalScore * 2 >= numberOfQuestions
        ? Haptics.NotificationFeedbackType.Success
        : Haptics.NotificationFeedbackType.Warning
    )
  }, [finalScore, numberOfQuestions])

  const handleViewResult = useCallback(() => {
    // Replace the finished quiz so system back goes to the quiz list instead
    // of landing on the score screen again.
    navigation.replace("QuizResult", { id })
  }, [id, navigation])

  const handleSkip = useCallback(() => {
    navigation.goBack()
  }, [navigation])

  return (
    <ThemedScreen center style={styles.screen}>
      <ThemedText variant="overline" tone="tertiary">
        Your score
      </ThemedText>
      <View style={styles.scoreRow}>
        <DisplayScore score={score} />
        <ThemedText variant="title2" tone="tertiary" style={styles.total}>
          {`/ ${numberOfQuestions}`}
        </ThemedText>
      </View>
      <View style={styles.buttonsContainer}>
        <ThemedButton
          title={"View results"}
          size="lg"
          onPress={handleViewResult}
          loading={isSaving}
          disabled={isSaving}
          style={styles.fullWidth}
        />
        <ThemedButton
          title={"Back to quizzes"}
          variant="quiet"
          onPress={handleSkip}
          style={styles.fullWidth}
        />
      </View>
    </ThemedScreen>
  )
}

const DisplayScore = ({
  score
}: { score: SharedValue<number> }) => {

  const [display, setDisplay] = useState(0)

  useAnimatedReaction(
    () => score.value,
    (current) => {
      runOnJS(setDisplay)(Math.round(current))
    }
  )

  return (
    <ThemedText variant="hero">
      {display}
    </ThemedText>
  )
}

const styles = StyleSheet.create(theme => ({
  screen: {
    paddingVertical: theme.space.xl,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: theme.space.xs,
  },
  total: {
    paddingBottom: theme.space.xl,
  },
  buttonsContainer: {
    width: "100%",
    paddingTop: theme.space.xxl,
    gap: theme.space.sm,
  },
  fullWidth: {
    width: "100%",
  },
}))

export default QuizFinishView
