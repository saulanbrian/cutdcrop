import { QuizListItem } from "@/src/api/types/quiz";
import { PressableScale, ThemedText, ThemedView } from "@/src/components/ui";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { View } from "react-native";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";
import { ScoreContainer } from "./ScoreContainer";
import { StatusContainer } from "./StatusContainer";
import { AttachmentButton } from "./AttachmentButton";
import { DeleteButton } from "./DeleteButton";
import { PlayButton } from "./PlayButton";
import QuizContextProvider from "@/src/context/quiz/QuizContext";

type QuizCardProps = QuizListItem & {
  onPress?: () => void;
  disabled?: boolean;
  selected?: boolean;
};

function QuizCard({ disabled, selected, onPress, ...quiz }: QuizCardProps) {
  const { theme } = useUnistyles();
  styles.useVariants({ selected });

  const meta = [
    // Pending/error quizzes have no question rows yet, so a count would read
    // "0 questions" for a quiz that is still being generated.
    quiz.questionCount > 0 ? `${quiz.questionCount} questions` : undefined,
    quiz.created_at ? extractMonthAndDay(quiz.created_at) : undefined,
  ]
    .filter((part): part is string => part !== undefined)
    .join(" · ");

  return (
    <QuizContextProvider {...quiz}>
      <View>
        <PressableScale
          accessibilityRole="button"
          clip={false}
          disabled={disabled}
          feedback="row"
          haptic="selection"
          onPress={onPress}
          overlayRadius={theme.radius.lg}
          style={styles.mainCard}
        >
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
        </PressableScale>
        {selected && (
          <ThemedView level="surface" style={styles.actionCard}>
            <DeleteButton />
            <AttachmentButton />
            <PlayButton />
          </ThemedView>
        )}
      </View>
    </QuizContextProvider>
  );
}

const styles = StyleSheet.create((theme) => ({
  mainCard: {
    padding: theme.space.lg,
    gap: theme.space.sm,
    backgroundColor: theme.colors.raised,
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    boxShadow: theme.elevation.card,
    variants: {
      selected: {
        true: {
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
        },
      },
    },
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
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    borderBottomLeftRadius: theme.radius.lg,
    borderBottomRightRadius: theme.radius.lg,
    borderCurve: "continuous",
  },
}));

export default QuizCard;
