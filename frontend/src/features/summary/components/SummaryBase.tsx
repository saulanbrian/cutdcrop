import { MaterialIcons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Summary } from "@/src/api/types/summary";
import { PressableSurface, ThemedText } from "@/src/components/ui";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";

export type SummaryBaseProps = {
  summary: Summary;
  /** Trailing control, e.g. the selection check in quiz creation. */
  trailing?: ReactNode;
  style?: StyleProp<ViewStyle>;
  rowStyle?: StyleProp<ViewStyle>;
  pressStyle?: StyleProp<ViewStyle>;
  overlayRadius?: number;
  onPress?: () => void;
  expanded?: boolean;
  selected?: boolean;
  radio?: boolean;
  accessibilityLabel?: string;
  haptic?: "impact" | "selection" | "none";
};

/**
 * Collapsed summary row shared by the summary list and quiz creation.
 * Status chrome, title, date, and body live here; each consumer supplies its
 * own press/expand or selection wrapper.
 */
function SummaryBase({
  summary,
  trailing,
  style,
  rowStyle,
  pressStyle,
  overlayRadius,
  onPress,
  expanded,
  selected,
  radio,
  accessibilityLabel,
  haptic = "selection",
}: SummaryBaseProps) {
  const { theme } = useUnistyles();
  const isError = summary.status === "error";
  const isPending = summary.status === "pending";

  const content = (
    <View style={[styles.row, rowStyle, style]}>
      <View
        style={[
          styles.iconTile,
          isError && styles.failedIconTile,
          isPending && styles.pendingIconTile,
        ]}
      >
        <MaterialIcons
          name={
            isError
              ? "error-outline"
              : isPending
                ? "auto-awesome"
                : "menu-book"
          }
          size={theme.size.icon.md}
          color={
            isError ? theme.colors.onErrorContainer : theme.colors.primary
          }
        />
      </View>
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <ThemedText variant="titleMd" numberOfLines={1} style={styles.title}>
            {summary.title}
          </ThemedText>
          <ThemedText
            variant="monoMd"
            tone={isPending ? "brand" : "secondary"}
          >
            {isPending ? "AI reading" : extractMonthAndDay(summary.created_at)}
          </ThemedText>
        </View>
        {isError ? (
          <>
            <ThemedText variant="bodySm" tone="secondary">
              Could not extract readable text from this PDF.
            </ThemedText>
            <ThemedText
              variant="labelMd"
              tone="danger"
              style={styles.failedHint}
            >
              Summarization failed · Tap to retry
            </ThemedText>
          </>
        ) : isPending ? (
          <View style={styles.skeletonGroup}>
            <View style={[styles.skeleton, styles.skeletonWide]} />
            <View style={[styles.skeleton, styles.skeletonNarrow]} />
          </View>
        ) : (
          <ThemedText variant="bodySm" tone="secondary" numberOfLines={2}>
            {summary.description ?? "Ready to study"}
          </ThemedText>
        )}
      </View>
      {trailing}
    </View>
  );

  if (!onPress) return content;

  return (
    <PressableSurface
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={radio ? "radio" : "button"}
      accessibilityState={
        radio ? { checked: !!selected } : expanded !== undefined ? { expanded } : undefined
      }
      haptic={haptic}
      onPress={onPress}
      overlayRadius={overlayRadius ?? theme.radius.card}
      style={pressStyle}
    >
      {content}
    </PressableSurface>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.space.sm,
    paddingVertical: theme.space.lg,
    paddingHorizontal: theme.space.xs,
  },
  iconTile: {
    width: theme.size.cardIcon,
    height: theme.size.cardIcon,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.surfaceVariant,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  failedIconTile: {
    backgroundColor: theme.colors.errorContainer,
  },
  pendingIconTile: {
    backgroundColor: theme.colors.primarySoft,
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
  failedHint: {
    paddingTop: theme.space.xs,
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

export default SummaryBase;
