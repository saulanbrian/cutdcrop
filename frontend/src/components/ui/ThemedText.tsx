import { Text, TextProps } from "react-native";
import Animated from "react-native-reanimated";
import { useUnistyles } from "react-native-unistyles";
import { TypeVariant } from "@/src/theme";

export type ThemedTextTone =
  | "primary"
  | "secondary"
  | "tertiary"
  | "disabled"
  | "brand"
  | "onAccent"
  | "success"
  | "warning"
  | "danger";

export type ThemedTextProps = TextProps & {
  variant?: TypeVariant;
  tone?: ThemedTextTone;
};

function ThemedText({
  style,
  variant = "body",
  tone = "primary",
  ...props
}: ThemedTextProps) {

  const { theme } = useUnistyles()
  const { colors } = theme

  const toneColor = {
    primary: colors.textPrimary,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    disabled: colors.textDisabled,
    brand: colors.brand,
    onAccent: colors.onAccent,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger,
  }[tone]

  return <Text style={[theme.type[variant], { color: toneColor }, style]} {...props} />
}

export const AnimatedThemedText = Animated.createAnimatedComponent(ThemedText)

export default ThemedText
