import { ThemedText } from "@/src/components/ui";
import { Entypo } from "@expo/vector-icons";
import { StyleProp, TextStyle, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

export type QuizOptionState = "idle" | "correct" | "wrong" | "muted";

export type QuizOptionBaseProps = {
  label: string;
  /** Semantic icon for true/false options, shown before the label. */
  icon?: "check" | "cross";
  /** Trailing review marker for multiple-choice options. */
  marker?: "check" | "cross";
  /** Visual state in the answer/review state table. */
  state?: QuizOptionState;
  /** Secondary line, e.g. "Your answer". */
  caption?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

type Tone = {
  background: string;
  borderColor: string;
  textColor: string;
  iconColor: string;
};

function QuizOptionBase({
  label,
  icon,
  marker,
  state = "idle",
  caption,
  style,
  textStyle,
}: QuizOptionBaseProps) {

  const { theme } = useUnistyles()
  const { colors, space, radius, border, size } = theme

  const tones: Record<QuizOptionState, Tone> = {
    idle: {
      background: colors.surface,
      borderColor: colors.border,
      textColor: colors.textPrimary,
      iconColor: colors.textSecondary,
    },
    correct: {
      background: colors.successWash,
      borderColor: colors.success,
      textColor: colors.textPrimary,
      iconColor: colors.success,
    },
    wrong: {
      background: colors.dangerWash,
      borderColor: colors.danger,
      textColor: colors.textPrimary,
      iconColor: colors.danger,
    },
    muted: {
      background: "transparent",
      borderColor: colors.border,
      textColor: colors.textSecondary,
      iconColor: colors.textTertiary,
    },
  }

  const tone = tones[state]

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: tone.background,
          borderColor: tone.borderColor,
          borderRadius: radius.md,
          borderWidth: border.hairline,
          paddingHorizontal: space.lg,
          paddingVertical: space.md,
          gap: space.xxs,
        },
        style,
      ]}
    >
      <View style={[styles.row, { gap: space.sm }]}>
        {icon && (
          <Entypo
            name={icon}
            size={size.icon.md}
            color={tone.iconColor}
          />
        )}
        <ThemedText
          style={[{ color: tone.textColor, flexShrink: 1 }, textStyle]}
        >
          {label}
        </ThemedText>
        {marker && (
          <Entypo
            name={marker}
            size={size.icon.md}
            color={tone.iconColor}
            style={styles.marker}
          />
        )}
      </View>
      {caption && (
        <ThemedText variant="caption" style={{ color: tone.iconColor }}>
          {caption}
        </ThemedText>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  marker: {
    marginLeft: "auto",
  },
})

export default QuizOptionBase
