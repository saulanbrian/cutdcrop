import { ReactNode } from "react";
import {
  ActivityIndicator,
  PressableProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";
import Animated from "react-native-reanimated";
import { useUnistyles } from "react-native-unistyles";
import ThemedText from "./ThemedText";
import PressableScale from "./PressableScale";

export type ThemedButtonVariant = "primary" | "secondary" | "quiet" | "danger"
export type ThemedButtonSize = "sm" | "md" | "lg"

export type ThemedButtonProps = Omit<PressableProps, "style" | "children"> & {
  title?: string
  children?: ReactNode
  variant?: ThemedButtonVariant
  size?: ThemedButtonSize
  loading?: boolean
  style?: StyleProp<ViewStyle>
  textStyle?: StyleProp<TextStyle>
  icon?: ReactNode
}

function ThemedButton({
  title,
  children,
  variant = "primary",
  size = "md",
  loading,
  disabled,
  style,
  textStyle,
  icon,
  ...props
}: ThemedButtonProps) {

  const { theme } = useUnistyles()
  const { colors, space, radius, size: sizes, border } = theme

  const variantStyles: Record<ThemedButtonVariant, ViewStyle> = {
    primary: { backgroundColor: colors.primary },
    secondary: {
      backgroundColor: colors.surfaceContainerLow,
      borderWidth: border.hairline,
      borderColor: colors.outline,
    },
    quiet: { backgroundColor: "transparent" },
    danger: {
      backgroundColor: colors.errorContainer,
      borderWidth: border.hairline,
      borderColor: colors.error,
    },
  }

  const labelColor: Record<ThemedButtonVariant, string> = {
    primary: colors.onPrimary,
    secondary: colors.onSurface,
    quiet: colors.primary,
    danger: colors.error,
  }

  const sizeStyles: Record<ThemedButtonSize, ViewStyle> = {
    sm: { minHeight: sizes.control.sm, paddingHorizontal: space.md },
    md: { minHeight: sizes.control.md, paddingHorizontal: space.lg },
    lg: { minHeight: sizes.control.lg, paddingHorizontal: space.xl },
  }

  const inactive = disabled || loading

  return (
    <PressableScale
      {...props}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      feedback="button"
      haptic={variant === "quiet" ? "none" : "impact"}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: space.sm,
          borderRadius: radius.md,
          opacity: inactive ? 0.5 : 1,
        },
        sizeStyles[size],
        variantStyles[variant],
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={labelColor[variant]} />
      ) : (
        <>
          {icon}
          {children ?? (
            <ThemedText
              variant={size === "sm" ? "subhead" : "headline"}
              style={[{ color: labelColor[variant] }, textStyle]}
            >
              {title}
            </ThemedText>
          )}
        </>
      )}
    </PressableScale>
  )
}

export const AnimatedThemedButton = Animated.createAnimatedComponent(ThemedButton)

export default ThemedButton
