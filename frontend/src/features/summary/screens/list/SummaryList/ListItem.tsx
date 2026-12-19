import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ThemedText } from "@/src/components/ui";
import { Summary } from "@/src/api/types/summary";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";

type SummaryListItemProps = {
  summary: Summary;
  last: boolean;
};

function SummaryListItem({ summary, last }: SummaryListItemProps) {
  const { theme } = useUnistyles();

  if (summary.status === "error") {
    return (
      <View style={[styles.failedCard, !last && styles.failedCardSpaced]}>
        <View style={styles.failedIconTile}>
          <Ionicons
            name="alert-circle-outline"
            size={theme.size.icon.md}
            color={theme.colors.onErrorContainer}
          />
        </View>
        <View style={styles.details}>
          <View style={styles.titleRow}>
            <ThemedText variant="titleMd" numberOfLines={1} style={styles.title}>
              {summary.title}
            </ThemedText>
            <ThemedText variant="monoMd" tone="secondary">
              {extractMonthAndDay(summary.created_at)}
            </ThemedText>
          </View>
          <ThemedText variant="bodySm" tone="secondary">
            Could not extract readable text from this document.
          </ThemedText>
          <ThemedText variant="labelMd" tone="danger" style={styles.failedHint}>
            Summarization failed · Tap to retry
          </ThemedText>
        </View>
      </View>
    );
  }

  if (summary.status === "pending") {
    return (
      <View style={[styles.row, !last && styles.rowDivider]}>
        <View style={styles.pendingIconTile}>
          <Ionicons
            name="sparkles"
            size={theme.size.icon.md}
            color={theme.colors.primary}
          />
        </View>
        <View style={styles.details}>
          <View style={styles.titleRow}>
            <ThemedText variant="titleMd" numberOfLines={1} style={styles.title}>
              {summary.title}
            </ThemedText>
            <ThemedText variant="monoMd" tone="brand">
              AI reading
            </ThemedText>
          </View>
          <View style={styles.skeletonGroup}>
            <View style={[styles.skeleton, styles.skeletonWide]} />
            <View style={[styles.skeleton, styles.skeletonNarrow]} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.row, !last && styles.rowDivider]}>
      <View style={styles.iconTile}>
        <Ionicons
          name="document-text-outline"
          size={theme.size.icon.md}
          color={theme.colors.primary}
        />
      </View>
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <ThemedText variant="titleMd" numberOfLines={1} style={styles.title}>
            {summary.title}
          </ThemedText>
          <ThemedText variant="monoMd" tone="secondary">
            {extractMonthAndDay(summary.created_at)}
          </ThemedText>
        </View>
        <ThemedText variant="bodySm" tone="secondary" numberOfLines={2}>
          {summary.description ?? "No description provided"}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  failedCard: {
    backgroundColor: theme.colors.errorContainerSoft,
    borderRadius: theme.radius.card,
    padding: theme.space.lg,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.sm,
  },
  failedCardSpaced: {
    marginBottom: theme.space.lg,
  },
  failedIconTile: {
    width: theme.size.cardIcon,
    height: theme.size.cardIcon,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.errorContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  failedHint: {
    paddingTop: theme.space.xs,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.sm,
    paddingVertical: theme.space.lg,
    paddingHorizontal: theme.space.xs,
  },
  rowDivider: {
    borderBottomWidth: theme.border.hairline,
    borderBottomColor: theme.colors.outlineVariant,
  },
  iconTile: {
    width: theme.size.cardIcon,
    height: theme.size.cardIcon,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
  },
  pendingIconTile: {
    width: theme.size.cardIcon,
    height: theme.size.cardIcon,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
    gap: theme.space.xs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: theme.space.sm,
  },
  title: {
    flex: 1,
  },
  skeletonGroup: {
    gap: theme.space.xs,
    paddingTop: theme.space.xs,
  },
  skeleton: {
    height: theme.size.skeletonHeight,
    borderRadius: theme.radius.full,
  },
  skeletonWide: {
    width: theme.size.summarySkeletonWidth.wide,
    backgroundColor: theme.colors.surfaceContainerHigh,
  },
  skeletonNarrow: {
    width: theme.size.summarySkeletonWidth.narrow,
    backgroundColor: theme.colors.surfaceContainerLow,
  },
}));

export default SummaryListItem;
