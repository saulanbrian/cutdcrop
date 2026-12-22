import { QuestionType, QuestionWithOptions } from "@/src/api/types/quiz";
import { ThemedText } from "@/src/components/ui";
import { Entypo } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import QuestionReviewOption from "./QuestionReviewOption";

type QuestionReviewProps = {
  question: QuestionWithOptions;
  pickedOptionId?: string;
  isCorrect: boolean;
};

function QuestionResultBadge({ correct }: { correct: boolean }) {
  const { theme } = useUnistyles();
  const status = correct ? "correct" : "wrong";
  const badgeVariantStyles = badgeStyles.useVariants({ status });

  return (
    <View style={badgeVariantStyles.badge}>
      <Entypo
        name={correct ? "check" : "cross"}
        size={theme.size.icon.sm}
        style={badgeVariantStyles.icon}
      />
    </View>
  );
}

function QuestionReview({ question, pickedOptionId, isCorrect }: QuestionReviewProps) {
  const trueOrFalse = question.type === QuestionType.TrueOrFalse;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.numberBadge}>
          <ThemedText variant="caption" tone="secondary">
            {question.position + 1}
          </ThemedText>
        </View>
        <ThemedText variant="headline" style={styles.questionText}>
          {question.text}
        </ThemedText>
        <QuestionResultBadge correct={isCorrect} />
      </View>
      <View style={styles.options}>
        {question.options.map((option) => (
          <QuestionReviewOption
            key={option.id}
            option={option}
            trueOrFalse={trueOrFalse}
            picked={option.id === pickedOptionId}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.sm,
  },
  numberBadge: {
    width: theme.size.icon.xl,
    height: theme.size.icon.xl,
    backgroundColor: theme.colors.surfaceContainerLow,
    borderRadius: theme.radius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  questionText: {
    flex: 1,
    paddingTop: theme.space.xxs,
  },
  options: {
    gap: theme.space.sm,
    marginLeft: theme.size.icon.xl + theme.space.sm,
  },
}));

const badgeStyles = StyleSheet.create((theme) => ({
  badge: {
    width: theme.size.icon.xl,
    height: theme.size.icon.xl,
    borderRadius: theme.radius.full,
    justifyContent: "center",
    alignItems: "center",
    variants: {
      status: {
        correct: { backgroundColor: theme.colors.successContainer },
        wrong: { backgroundColor: theme.colors.errorContainer },
      },
    },
  },
  icon: {
    variants: {
      status: {
        correct: { color: theme.colors.success },
        wrong: { color: theme.colors.error },
      },
    },
  },
}));

export default QuestionReview;
