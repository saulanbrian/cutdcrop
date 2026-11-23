import { QuestionType, QuestionWithOptions } from "@/src/api/types/quiz";
import QuizOptionBase, {
  QuizOptionState,
} from "@/src/components/quiz/QuizForm/QuizOptionBase";
import { ThemedText } from "@/src/components/ui";
import { Entypo } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type QuestionReviewProps = {
  question: QuestionWithOptions;
  pickedOptionId?: string;
};

function QuestionReview({ question, pickedOptionId }: QuestionReviewProps) {
  const { theme } = useUnistyles();
  const trueOrFalse = question.type === QuestionType.TrueOrFalse;
  const correct = question.options.some(
    (option) => option.id === pickedOptionId && option.is_correct,
  );

  const formatLabel = (value: string) => {
    if (!trueOrFalse) return value;
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const optionState = (
    optionIsCorrect: boolean,
    picked: boolean,
  ): QuizOptionState => {
    if (optionIsCorrect) return "correct";
    if (picked) return "wrong";
    return "muted";
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View
          style={[
            styles.numberBadge,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <ThemedText variant="caption" tone="secondary">
            {question.position + 1}
          </ThemedText>
        </View>
        <ThemedText variant="headline" style={styles.questionText}>
          {question.text}
        </ThemedText>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: correct
                ? theme.colors.successWash
                : theme.colors.dangerWash,
            },
          ]}
        >
          <Entypo
            name={correct ? "check" : "cross"}
            size={theme.size.icon.sm}
            color={correct ? theme.colors.success : theme.colors.danger}
          />
        </View>
      </View>
      <View style={styles.options}>
        {question.options.map((option) => {
          const picked = option.id === pickedOptionId;
          return (
            <QuizOptionBase
              key={option.id}
              label={formatLabel(option.value)}
              icon={
                trueOrFalse
                  ? option.value === "true"
                    ? "check"
                    : "cross"
                  : undefined
              }
              marker={
                trueOrFalse
                  ? undefined
                  : option.is_correct
                    ? "check"
                    : picked
                      ? "cross"
                      : undefined
              }
              state={optionState(option.is_correct, picked)}
              caption={picked ? "Your answer" : undefined}
            />
          );
        })}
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
    borderRadius: theme.radius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  questionText: {
    flex: 1,
    paddingTop: theme.space.xxs,
  },
  statusBadge: {
    width: theme.size.icon.xl,
    height: theme.size.icon.xl,
    borderRadius: theme.radius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  options: {
    gap: theme.space.sm,
  },
}));

export default QuestionReview;
