import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import PressableScale from "./PressableScale";
import ThemedText from "./ThemedText";

export type PickRowVariant = "row" | "slot";

export type PickRowProps = {
  icon: ReactNode;
  title: string;
  caption?: string;
  trailing?: ReactNode;
  variant?: PickRowVariant;
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * A full-width control that adds or picks something: a file, a cover, a summary.
 * `row` reads as a filled item, `slot` reads as an empty target.
 */
function PickRow({
  icon,
  title,
  caption,
  trailing,
  variant = "row",
  onPress,
  disabled,
  accessibilityLabel,
  style,
}: PickRowProps) {

  const { theme } = useUnistyles()
  const slot = variant === "slot"

  return (
    <PressableScale
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="button"
      clip={false}
      disabled={disabled}
      feedback="row"
      haptic="impact"
      onPress={onPress}
      overlayRadius={theme.radius.lg}
      style={style}
    >
      <View
        style={[
          styles.container,
          slot ? styles.slot : styles.row,
          disabled && styles.disabled,
        ]}
      >
        <View style={[styles.iconWell, slot && styles.iconWellSlot]}>
          {icon}
        </View>
        <View style={[styles.labels, slot && styles.labelsSlot]}>
          <ThemedText variant="headline" numberOfLines={1}>
            {title}
          </ThemedText>
          {caption ? (
            <ThemedText variant="caption" tone="tertiary" numberOfLines={2}>
              {caption}
            </ThemedText>
          ) : null}
        </View>
        {!slot ? trailing : null}
      </View>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    borderWidth: theme.border.hairline,
    padding: theme.space.lg,
  },
  row: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderColor: theme.colors.outlineVariant,
    boxShadow: theme.elevation.card,
    flexDirection: "row",
    gap: theme.space.md,
  },
  slot: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderColor: theme.colors.outline,
    borderStyle: "dashed",
    gap: theme.space.sm,
    paddingVertical: theme.space.xxl,
  },
  disabled: {
    opacity: 0.5,
  },
  iconWell: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceContainerLow,
    borderRadius: theme.radius.md,
    height: theme.size.hit,
    justifyContent: "center",
    width: theme.size.hit,
  },
  iconWellSlot: {
    height: theme.size.control.md,
    width: theme.size.control.md,
  },
  labels: {
    flex: 1,
    gap: theme.space.xxs,
  },
  labelsSlot: {
    alignItems: "center",
    flex: 0,
  },
}))

export default PickRow
