import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { ThemedText } from "@/src/components/ui"
import { useQuiz } from "@/src/context/quiz/QuizContext"

export const ScoreContainer = () => {

  const { score, questionCount } = useQuiz()

  // Never attempted: there is no score to show. Rendering `0/0` here would tell
  // the user they scored zero.
  if (score === null || questionCount === 0) return null

  const ratio = Math.min(score / questionCount, 1)

  return (
    <View style={styles.container}>
      <ThemedText variant="caption" tone="secondary">
        {`${score}/${questionCount} correct`}
      </ThemedText>
      {/* Decorative: the label above already states the score. */}
      <View
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={styles.track}
      >
        <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.xs,
    marginTop: theme.space.xs,
  },
  track: {
    height: theme.size.dot.sm,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.border,
    overflow: "hidden",
  },
  fill: {
    height: theme.size.dot.sm,
    backgroundColor: theme.colors.brand,
  },
}))
