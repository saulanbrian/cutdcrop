import { Summary } from "@/src/api/types/summary";
import { SummaryCardBase } from "@/src/components/summary/SummaryCard";
import {
  FormSection,
  PickRow,
  PressableScale,
  ThemedButton,
  ThemedText,
} from "@/src/components/ui";
import SummaryContextProvider from "@/src/context/summary/SummaryContext";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type QuizCreationFormProps = {
  selectedSummary?: Summary;
  onPickSummaryPress: () => void;
  onRemoveSummary: () => void;
};

type SummaryFieldProps = {
  onPress: () => void;
  onRemoveSummary: () => void;
  selectedSummary?: Summary;
};

/**
 * Body of the New quiz screen: pick a summary, read the rule.
 */
function QuizCreationForm({
  selectedSummary,
  onPickSummaryPress,
  onRemoveSummary,
}: QuizCreationFormProps) {
  return (
    <FormSection
      label="Summary"
      hint="One quiz per summary. It must be ready to view."
    >
      <SummaryField
        selectedSummary={selectedSummary}
        onRemoveSummary={onRemoveSummary}
        onPress={onPickSummaryPress}
      />
    </FormSection>
  );
}

function SummaryField({
  selectedSummary,
  onRemoveSummary,
  onPress,
}: SummaryFieldProps) {
  const { theme } = useUnistyles();

  if (selectedSummary) {
    return (
      <View style={styles.selected}>
        <PressableScale
          accessibilityLabel="Change summary"
          accessibilityRole="button"
          clip={false}
          feedback="row"
          haptic="selection"
          onPress={onPress}
          overlayRadius={theme.radius.lg}
          style={styles.pickedSummary}
        >
          <SummaryContextProvider {...selectedSummary}>
            <SummaryCardBase />
          </SummaryContextProvider>
        </PressableScale>
        <View style={styles.selectedFooter}>
          <ThemedText variant="caption" tone="tertiary">
            Selected summary
          </ThemedText>
          <ThemedButton
            onPress={onRemoveSummary}
            size="sm"
            title="Remove"
            variant="quiet"
          />
        </View>
      </View>
    );
  }

  return (
    <PickRow
      accessibilityLabel="Choose a summary"
      caption="Only ready summaries with no quiz"
      icon={
        <Ionicons
          name="sparkles-outline"
          size={theme.size.icon.md}
          color={theme.colors.brand}
        />
      }
      onPress={onPress}
      title="Choose a summary"
      variant="slot"
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  selected: {
    gap: theme.space.sm,
  },
  pickedSummary: {
    borderRadius: theme.radius.lg,
  },
  selectedFooter: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: theme.space.xs,
  },
}));

export default QuizCreationForm;
