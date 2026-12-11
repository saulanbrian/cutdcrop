import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Summary } from "@/src/api/types/summary";
import { SummaryCardBase } from "@/src/components/summary/SummaryCard";
import { PressableScale, ThemedText, ThemedView } from "@/src/components/ui";
import SummaryContextProvider from "@/src/context/summary/SummaryContext";

type SummaryInputButtonProps = {
  onPress: () => void;
  onRemoveSummary: () => void;
  selectedSummary?: Summary;
};

function SummaryInputButton({
  selectedSummary,
  onRemoveSummary,
  onPress,
}: SummaryInputButtonProps) {

  const { theme } = useUnistyles()

  if (selectedSummary) {
    return (
      <PressableScale
        accessibilityRole="button"
        clip={false}
        feedback="row"
        haptic="selection"
        onPress={onRemoveSummary}
        overlayRadius={theme.radius.lg}
        style={styles.pickedSummary}
      >
        <SummaryContextProvider {...selectedSummary}>
          <SummaryCardBase />
        </SummaryContextProvider>
      </PressableScale>
    );
  }

  return (
    <PressableScale
      accessibilityRole="button"
      haptic="impact"
      onPress={onPress}
      style={styles.pickButton}
    >
      <ThemedView style={styles.summaryInputButton} level="surface">
        <ThemedText variant="title3" tone="secondary">
          Pick a summary
        </ThemedText>
      </ThemedView>
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  pickButton: {
    borderRadius: theme.radius.lg,
  },
  pickedSummary: {
    borderRadius: theme.radius.lg,
  },
  summaryInputButton: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    borderWidth: theme.border.thin,
    borderStyle: "dashed",
    borderColor: theme.colors.borderStrong,
    padding: theme.space.xl,
    height: 160,
    justifyContent: "center",
    alignItems: "center",
  },
}));

export default SummaryInputButton;
