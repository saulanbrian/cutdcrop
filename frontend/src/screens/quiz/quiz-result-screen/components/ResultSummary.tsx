import { ThemedText, ThemedView } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type ResultSummaryProps = {
  correct: number;
  total: number;
};

function ResultSummary({ correct, total }: ResultSummaryProps) {

  const { theme } = useUnistyles()
  const incorrect = Math.max(total - correct, 0)
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <ThemedView level="raised" style={styles.container}>
      <ThemedText variant="overline" tone="tertiary">
        Result
      </ThemedText>
      <View style={styles.scoreRow}>
        <ThemedText variant="display">
          {`${correct}/${total}`}
        </ThemedText>
        <ThemedText variant="title3" tone="tertiary" style={styles.scoreCaption}>
          {`${percentage}%`}
        </ThemedText>
      </View>
      <View style={[styles.track, { backgroundColor: theme.colors.surfaceContainerLow }]}>
        <View
          style={[
            styles.fill,
            {
              backgroundColor: theme.colors.primary,
              width: `${percentage}%`,
            },
          ]}
        />
      </View>
      <View style={styles.legend}>
        <LegendItem
          color={theme.colors.success}
          label={`${correct} correct`}
        />
        <LegendItem
          color={theme.colors.error}
          label={`${incorrect} incorrect`}
        />
      </View>
    </ThemedView>
  )
}

const LegendItem = ({ color, label }: { color: string; label: string }) => {

  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <ThemedText variant="caption" tone="secondary">
        {label}
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    padding: theme.space.lg,
    gap: theme.space.sm,
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outlineVariant,
    boxShadow: theme.elevation.card,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: theme.space.sm,
  },
  scoreCaption: {
    paddingBottom: theme.space.sm,
  },
  track: {
    height: theme.space.sm,
    borderRadius: theme.radius.full,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: theme.radius.full,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.lg,
    marginTop: theme.space.xs,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
  },
  legendDot: {
    width: theme.size.dot.md,
    height: theme.size.dot.md,
    borderRadius: theme.radius.full,
  },
}))

export default ResultSummary
