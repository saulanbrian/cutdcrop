import { MaterialIcons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { QuizListItem } from "@/src/api/types/quiz";
import { PressableSurface, ThemedText } from "@/src/components/ui";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";
import { ScoreContainer } from "./ScoreContainer";

type CardProps = QuizListItem & {
  onPress?: () => void;
  disabled?: boolean;
};

function questionCountLabel(questionCount: number): string {
  return `${questionCount} ${questionCount === 1 ? "question" : "questions"}`;
}

function progressLabel(quiz: QuizListItem): string {
  if (quiz.questionCount === 0 || quiz.score === null) {
    return "Not attempted · Start";
  }
  const percent = Math.min(
    Math.round((quiz.score / quiz.questionCount) * 100),
    100,
  );
  return percent >= 100
    ? `Completed · ${quiz.score}/${quiz.questionCount}`
    : `${percent}% complete · Resume`;
}

function metaLine(quiz: QuizListItem): string {
  return [
    quiz.questionCount > 0
      ? questionCountLabel(quiz.questionCount)
      : undefined,
    quiz.created_at ? extractMonthAndDay(quiz.created_at) : undefined,
  ]
    .filter((part): part is string => part !== undefined)
    .join(" · ");
}

function Card({ onPress, disabled, ...quiz }: CardProps) {
  const { theme } = useUnistyles();

  let surface: StyleProp<ViewStyle>;
  let body: ReactNode;

  if (quiz.status === "error") {
    surface = [styles.card, styles.failedCard];
    body = (
      <>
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
          <MaterialIcons
            name="error-outline"
            size={theme.size.icon.lg}
            color={theme.colors.onErrorContainer}
          />
        </View>
      </>
    );
  } else if (quiz.status === "pending") {
    surface = [styles.card, styles.surfaceCard];
    body = (
      <>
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
          <MaterialIcons
            name="auto-awesome"
            size={theme.size.icon.lg}
            color={theme.colors.primary}
          />
        </View>
      </>
    );
  } else {
    const meta = metaLine(quiz);
    const label = progressLabel(quiz);
    surface = [styles.card, styles.surfaceCard];
    body = (
      <>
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
      </>
    );
  }

  if (!onPress) return <View style={surface}>{body}</View>;

  return (
    <PressableSurface
      disabled={disabled}
      haptic="selection"
      onPress={onPress}
      overlayColor={theme.colors.pressedOverlay}
      overlayRadius={theme.radius.card}
      style={surface}
    >
      {body}
    </PressableSurface>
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

export default Card;
