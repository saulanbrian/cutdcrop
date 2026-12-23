import { ReactNode } from "react";
import {
  ActivityIndicator,
  PressableProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";
import { useUnistyles } from "react-native-unistyles";
import ThemedText, { ThemedTextProps, ThemedTextTone } from "./ThemedText";
import PressableSurface, { PressableSurfaceHaptic } from "./PressableSurface";

/** Variants from Stitch `components/button.html`. */
export type ThemedButtonVariant =
  | "primary"
  | "secondary"
  | "with-icon"
  | "accent"
  | "destructive"
  | "destructive-icon"
  | "icon"
  | "ghost";

export type ThemedButtonProps = Omit<PressableProps, "style" | "children"> & {
  title?: string;
  icon?: ReactNode;
  variant?: ThemedButtonVariant;
  textVariant?: ThemedTextProps["variant"];
  textTone?: ThemedTextTone;
  haptic?: PressableSurfaceHaptic;
  loading?: boolean;
  /** Pressed-state tint. Defaults to the Stitch hover color of the variant. */
  overlayColor?: string;
  overlayRadius?: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

/**
 * Single button primitive for the app. Renders an icon and/or title using the
 * Stitch button variants; use PressableSurface for custom composite rows.
 */
function ThemedButton({
  title,
  icon,
  variant = "primary",
  textVariant,
  textTone,
  haptic,
  loading = false,
  overlayColor,
  overlayRadius,
  disabled,
  style,
  textStyle,
  ...props
}: ThemedButtonProps) {
  const { theme } = useUnistyles();
  const { colors, radius, space, size, border } = theme;

  const iconOnly = variant === "icon" || variant === "destructive-icon";
  const outlined =
    variant === "secondary" ||
    variant === "icon" ||
    variant === "destructive-icon";

  const geometry: ViewStyle = iconOnly
    ? { width: size.cardIcon, height: size.cardIcon, padding: 0 }
    : variant === "ghost"
      ? {}
      : {
          minHeight: size.control.md,
          paddingHorizontal: space.lg,
          paddingVertical: space.sm,
          gap:
            variant === "with-icon" ||
            variant === "accent" ||
            variant === "destructive"
              ? space.xs
              : space.sm,
        };

  const skin: ViewStyle = {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    borderRadius: variant === "icon" ? radius.full : radius.md,
    backgroundColor: {
      primary: colors.primary,
      secondary: colors.surfaceContainerLowest,
      "with-icon": colors.primary,
      accent: colors.secondary,
      destructive: colors.error,
      "destructive-icon": colors.surfaceContainerLowest,
      icon: colors.surfaceContainerLowest,
      ghost: "transparent",
    }[variant],
    borderWidth: outlined ? border.outline : 0,
    borderColor: outlined ? colors.outlineVariant : "transparent",
  };

  const defaultTone = (
    {
      primary: "onAccent",
      secondary: "brand",
      "with-icon": "onAccent",
      accent: "onSecondary",
      destructive: "onError",
      "destructive-icon": "danger",
      icon: "primary",
      ghost: "secondary",
    } satisfies Record<ThemedButtonVariant, ThemedTextTone>
  )[variant];

  const defaultOverlay =
    overlayColor ??
    {
      primary: colors.primaryContainer,
      secondary: colors.surfaceContainerLow,
      "with-icon": colors.primaryContainer,
      accent: colors.pressedOverlay,
      destructive: colors.pressedOverlay,
      "destructive-icon": colors.errorContainer,
      icon: colors.surfaceContainerLow,
      ghost: colors.surfaceContainerLow,
    }[variant];

  const indicatorColor =
    defaultTone === "onAccent"
      ? colors.onPrimary
      : defaultTone === "onSecondary"
        ? colors.onSecondary
        : defaultTone === "onError"
          ? colors.onError
          : colors.primary;

  return (
    <PressableSurface
      {...props}
      accessibilityState={{
        disabled: !!(disabled || loading),
        busy: loading,
        ...props.accessibilityState,
      }}
      haptic={haptic ?? (variant === "ghost" ? "none" : "impact")}
      overlayColor={defaultOverlay}
      overlayRadius={
        overlayRadius ?? (variant === "icon" ? radius.full : radius.md)
      }
      disabled={disabled || loading}
      style={[geometry, skin, style]}
    >
      {loading ? <ActivityIndicator color={indicatorColor} /> : icon}
      {title ? (
        <ThemedText
          variant={textVariant ?? "labelLg"}
          tone={textTone ?? defaultTone}
          style={textStyle}
        >
          {title}
        </ThemedText>
      ) : null}
    </PressableSurface>
  );
}

export default ThemedButton;
