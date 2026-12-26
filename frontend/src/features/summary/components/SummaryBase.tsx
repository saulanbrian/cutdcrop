import { MaterialIcons } from "@expo/vector-icons";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Summary } from "@/src/api/types/summary";
import { PressableSurface, ThemedText } from "@/src/components/ui";
import extractMonthAndDay from "@/src/utils/extract-month-and-day";

export type SummaryBaseProps = {
  summary: Summary;
  style?: StyleProp<ViewStyle>;
  rowStyle?: StyleProp<ViewStyle>;
  pressStyle?: StyleProp<ViewStyle>;
  overlayRadius?: number;
  onPress?: () => void;
  expanded?: boolean;
  selectable?: boolean;
  selected?: boolean;
  accessibilityLabel?: string;
  haptic?: "impact" | "selection" | "none";
};

/**
 * Collapsed summary row shared by the summary list and quiz creation.
 * Selectable rows replace the date with a state-aware check control.
 */
function SummaryBase({
  summary,
  style,
  rowStyle,
  pressStyle,
  overlayRadius,
  onPress,
  expanded,
  selectable = false,
  selected = false,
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
        <View
          style={[styles.titleRow, selectable && styles.selectableTitleRow]}
        >
          <ThemedText variant="titleMd" numberOfLines={1} style={styles.title}>
            {summary.title}
          </ThemedText>
          {selectable ? (
            <View
              style={[
                styles.selectionCheck,
                selected && styles.selectedCheck,
              ]}
            >
              {selected ? (
                <MaterialIcons
                  color={theme.colors.onPrimary}
                  name="check"
                  size={theme.size.icon.sm}
                />
              ) : null}
            </View>
          ) : (
            <ThemedText
              variant="monoMd"
              tone={isPending ? "brand" : "secondary"}
            >
              {isPending ? "AI reading" : extractMonthAndDay(summary.created_at)}
            </ThemedText>
          )}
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
    </View>
  );

  if (!onPress) return content;

  return (
    <PressableSurface
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={selectable ? "radio" : "button"}
      accessibilityState={
        selectable ? { checked: selected } : expanded !== undefined ? { expanded } : undefined
      }
      haptic={haptic}
      onPress={onPress}
      overlayColor={
        selectable ? theme.colors.primaryTint : theme.colors.pressedOverlay
      }
      overlayRadius={overlayRadius ?? theme.radius.card}
      style={[
        pressStyle,
        selectable && selected && styles.selectedRow,
      ]}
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
  selectedRow: {
    backgroundColor: theme.colors.primaryTint,
  },
  selectionCheck: {
    width: theme.size.icon.lg,
    height: theme.size.icon.lg,
    borderRadius: theme.radius.full,
    borderColor: theme.colors.outlineVariant,
    borderWidth: theme.border.outline,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  selectedCheck: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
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
  selectableTitleRow: {
    alignItems: "center",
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
