import { Summary } from "@/src/api/types/summary";
import { ThemedText } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import SummaryInputButton from "./SummaryInputButton";

const QUIZ_NOTES = [
  "one quiz per summary",
  "the summary must be ready to view",
];

type QuizCreationFormProps = {
  selectedSummary?: Summary;
  onPickSummaryPress: () => void;
  onRemoveSummary: () => void;
};

/**
 * Body of the New quiz screen: pick a summary, read the two rules.
 */
function QuizCreationForm({
  selectedSummary,
  onPickSummaryPress,
  onRemoveSummary,
}: QuizCreationFormProps) {
  return (
    <View style={styles.container}>
      <SummaryInputButton
        selectedSummary={selectedSummary}
        onRemoveSummary={onRemoveSummary}
        onPress={onPickSummaryPress}
      />
      <View style={styles.notes}>
        <ThemedText variant="overline" tone="secondary">
          Note
        </ThemedText>
        {QUIZ_NOTES.map((note, i) => (
          <ThemedText variant="caption" tone="secondary" key={i.toString()}>
            {`${i + 1}. ${note}`}
          </ThemedText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.lg,
  },
  notes: {
    gap: theme.space.xs,
  },
}));

export default QuizCreationForm;
