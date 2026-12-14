import { QuizListItem } from "@/src/api/types/quiz";
import { ThemedText, ThemedView } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";
import { View } from "react-native";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";
import { ScoreContainer } from "./ScoreContainer";
import { StatusContainer } from "./StatusContainer";
import QuizContextProvider from "@/src/context/quiz/QuizContext";

type QuizCardProps = QuizListItem;

function QuizCard(quiz: QuizCardProps) {
  const meta = [
    // No count until the questions exist.
    quiz.questionCount > 0 ? `${quiz.questionCount} questions` : undefined,
    quiz.created_at ? extractMonthAndDay(quiz.created_at) : undefined,
  ]
    .filter((part): part is string => part !== undefined)
    .join(" · ");

  return (
    <QuizContextProvider {...quiz}>
      <ThemedView level="raised" style={styles.mainCard}>
        <ThemedText numberOfLines={1} variant="title3">
          {quiz.summaryTitle}
        </ThemedText>
        <View style={styles.headerRow}>
          <StatusContainer />
          {meta !== "" && (
            <ThemedText
              numberOfLines={1}
              style={styles.meta}
              tone="tertiary"
              variant="caption"
            >
              {meta}
            </ThemedText>
          )}
        </View>
        <ScoreContainer />
      </ThemedView>
    </QuizContextProvider>
  );
}

const styles = StyleSheet.create((theme) => ({
  mainCard: {
    padding: theme.space.lg,
    gap: theme.space.sm,
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    boxShadow: theme.elevation.card,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.sm,
  },
  meta: {
    flexShrink: 1,
  },
}));

export default QuizCard;
