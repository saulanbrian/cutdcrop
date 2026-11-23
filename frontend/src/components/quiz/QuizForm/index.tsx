import { QuestionType, QuestionWithOptions } from "@/src/api/types/quiz";
import { ThemedText } from "@/src/components/ui";
import QuizOption from "./QuizOption";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type QuizFormProps = {
  question: QuestionWithOptions | undefined;
  index: number;
  total: number;
  onPick: (optionId: string) => void;
};

function QuizForm({ question, index, total, onPick }: QuizFormProps) {
  if (!question) return null;

  const trueOrFalse = question.type === QuestionType.TrueOrFalse;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText variant="caption" tone="tertiary">
          {`Question ${index + 1} of ${total}`}
        </ThemedText>
        <ThemedText variant="title2">{question.text}</ThemedText>
      </View>
      <View style={styles.options}>
        {question.options.map((option) => (
          <QuizOption
            key={option.id}
            label={option.value}
            icon={
              trueOrFalse
                ? option.value === "true"
                  ? "check"
                  : "cross"
                : undefined
            }
            onPress={() => onPick(option.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.xl,
    paddingTop: theme.space.lg,
  },
  header: {
    gap: theme.space.sm,
  },
  options: {
    gap: theme.space.sm,
  },
}));

export default QuizForm;
