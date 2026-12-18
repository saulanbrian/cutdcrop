import { QuestionType, QuestionWithOptions } from "@/src/api/types/quiz";
import { PressableScale, ThemedText } from "@/src/components/ui";
import { Entypo } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type QuizFormProps = {
  question: QuestionWithOptions | undefined;
  index: number;
  total: number;
  onPick: (optionId: string) => void;
};

type QuizOptionProps = {
  label: string;
  icon?: "check" | "cross";
  onPress: () => void;
};

function QuizOption({ label, icon, onPress }: QuizOptionProps) {
  const { theme } = useUnistyles();

  return (
    <PressableScale
      accessibilityRole="button"
      feedback="row"
      haptic="selection"
      onPress={onPress}
      style={optionStyles.card}
    >
      <View style={optionStyles.content}>
        {icon && (
          <Entypo
            name={icon}
            size={theme.size.icon.md}
            color={theme.colors.onSurfaceVariant}
          />
        )}
        <ThemedText style={optionStyles.label}>{label}</ThemedText>
      </View>
    </PressableScale>
  );
}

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

const optionStyles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.surfaceContainerLow,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.radius.md,
    borderWidth: theme.border.hairline,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
  },
  content: {
    alignItems: "center",
    flexDirection: "row",
    gap: theme.space.sm,
  },
  label: {
    flexShrink: 1,
  },
}));

export default QuizForm;
