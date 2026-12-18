import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import ThemedText from "./ThemedText";

export type StatusBadgeTone = "success" | "danger" | "warning" | "neutral"

type StatusBadgeProps = {
  tone: StatusBadgeTone
  label: string
  style?: StyleProp<ViewStyle>
}

function StatusBadge({ tone, label, style }: StatusBadgeProps) {

  const { theme } = useUnistyles()
  const { colors, space, radius, size } = theme

  const toneColors: Record<StatusBadgeTone, { background: string; foreground: string }> = {
    success: { background: colors.successContainer, foreground: colors.success },
    danger: { background: colors.errorContainer, foreground: colors.error },
    warning: { background: colors.warningContainer, foreground: colors.warning },
    neutral: { background: colors.surfaceContainerLow, foreground: colors.onSurfaceVariant },
  }

  const { background, foreground } = toneColors[tone]

  return (
    <View
      accessibilityLabel={label}
      style={[
        styles.badge,
        {
          backgroundColor: background,
          borderRadius: radius.full,
          paddingHorizontal: space.sm,
          paddingVertical: space.xxs,
          gap: space.xs,
        },
        style,
      ]}
    >
      <View
        style={{
          backgroundColor: foreground,
          width: size.dot.sm,
          height: size.dot.sm,
          borderRadius: radius.full,
        }}
      />
      <ThemedText variant="caption" style={{ color: foreground }}>
        {label}
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
})

export default StatusBadge
