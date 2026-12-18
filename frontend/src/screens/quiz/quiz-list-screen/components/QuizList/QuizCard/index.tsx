import { Ionicons } from "@expo/vector-icons";
import { QuizListItem } from "@/src/api/types/quiz";
import { ThemedText } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";
import { ScoreContainer } from "./ScoreContainer";

type QuizCardProps = QuizListItem;

function questionCountLabel(questionCount: number): string {
  return `${questionCount} ${questionCount === 1 ? "question" : "questions"}`;
}

function progressLabel(quiz: QuizCardProps): string {
  if (quiz.questionCount === 0 || quiz.score === null) return "Start quiz";
  if (quiz.score >= quiz.questionCount) return "Completed";
  const percent = Math.min(
    Math.round((quiz.score / quiz.questionCount) * 100),
    100,
  );
  return `${percent}% complete · Resume quiz`;
}

function metaLine(quiz: QuizCardProps): string {
  return [
    quiz.questionCount > 0
      ? questionCountLabel(quiz.questionCount)
      : undefined,
    quiz.created_at ? extractMonthAndDay(quiz.created_at) : undefined,
  ]
    .filter((part): part is string => part !== undefined)
    .join(" · ");
}

function QuizCard(quiz: QuizCardProps) {
  const { theme } = useUnistyles();

  if (quiz.status === "error") {
    return (
      <View style={[styles.card, styles.failedCard]}>
        <View style={styles.details}>
          <View style={styles.titleGroup}>
            <ThemedText variant="titleLg" numberOfLines={1}>
              {quiz.summaryTitle}
            </ThemedText>
            <ThemedText variant="bodySm" tone="secondary" numberOfLines={2}>
              Could not generate questions from this summary.
            </ThemedText>
          </View>
          <ThemedText variant="labelMd" tone="danger" numberOfLines={1}>
            Generation failed · Tap for options
          </ThemedText>
        </View>
        <View style={[styles.statusIcon, styles.failedIcon]}>
          <Ionicons
            name="alert-circle-outline"
            size={theme.size.icon.lg}
            color={theme.colors.onErrorContainer}
          />
        </View>
      </View>
    );
  }

  if (quiz.status === "pending") {
    return (
      <View style={[styles.card, styles.surfaceCard]}>
        <View style={styles.details}>
          <View style={styles.titleGroup}>
            <ThemedText variant="titleLg" numberOfLines={1}>
              {quiz.summaryTitle}
            </ThemedText>
            <View style={styles.skeleton} />
          </View>
          <ThemedText variant="labelMd" tone="brand" numberOfLines={1}>
            AI generating questions…
          </ThemedText>
        </View>
        <View style={[styles.statusIcon, styles.pendingIcon]}>
          <Ionicons
            name="sparkles"
            size={theme.size.icon.lg}
            color={theme.colors.primary}
          />
        </View>
      </View>
    );
  }

  const meta = metaLine(quiz);
  const label = progressLabel(quiz);

  return (
    <View style={[styles.card, styles.surfaceCard]}>
      <View style={styles.details}>
        <View style={styles.titleGroup}>
          <ThemedText variant="titleLg" numberOfLines={1}>
            {quiz.summaryTitle}
          </ThemedText>
          {meta !== "" && (
            <ThemedText variant="bodySm" tone="secondary" numberOfLines={1}>
              {meta}
            </ThemedText>
          )}
        </View>
        <ThemedText variant="labelMd" tone="brand" numberOfLines={1}>
          {label}
        </ThemedText>
      </View>
      <ScoreContainer
        score={quiz.score}
        questionCount={quiz.questionCount}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.lg,
    padding: theme.space.page,
    borderRadius: theme.radius.card,
  },
  surfaceCard: {
    backgroundColor: theme.colors.surfaceContainerLowest,
  },
  failedCard: {
    backgroundColor: theme.colors.errorContainerSoft,
  },
  details: {
    flex: 1,
    gap: theme.space.sm,
  },
  titleGroup: {
    gap: theme.space.xs,
  },
  skeleton: {
    width: theme.size.skeletonWidth,
    height: theme.size.skeletonHeight,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceContainerHigh,
  },
  statusIcon: {
    width: theme.size.cardIcon,
    height: theme.size.cardIcon,
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  pendingIcon: {
    backgroundColor: theme.colors.primarySoft,
  },
  failedIcon: {
    backgroundColor: theme.colors.errorContainer,
  },
}));

export default QuizCard;
