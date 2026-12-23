/* eslint-disable react-hooks/immutability -- Reanimated SharedValues intentionally mutate .value. */
import * as Haptics from "expo-haptics";
import { ReactNode } from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { easing, motion } from "@/src/theme";

export type PressableSurfaceHaptic = "impact" | "selection" | "none";

export type PressableSurfaceProps = Omit<
  PressableProps,
  "style" | "children"
> & {
  children: ReactNode;
  haptic?: PressableSurfaceHaptic;
  /** Pressed-state tint. Defaults to `surfaceContainerLow`. */
  overlayColor?: string;
  overlayRadius?: number;
  style?: StyleProp<ViewStyle>;
};

const STATE_CHANGE = {
  duration: motion.fast,
  easing: Easing.bezier(...easing.out),
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Press feedback shared by buttons and custom press surfaces: a 120ms state change, no scale. */
function PressableSurface({
  children,
  haptic = "none",
  overlayColor,
  overlayRadius,
  disabled,
  onPressIn,
  onPressOut,
  style,
  ...props
}: PressableSurfaceProps) {
  const { theme } = useUnistyles();
  const reduceMotion = useReducedMotion();
  const pressed = useSharedValue(0);

  const pressStyle = useAnimatedStyle(() => ({ opacity: pressed.value }));

  const fireHaptic = () => {
    if (haptic === "impact") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (haptic === "selection") {
      void Haptics.selectionAsync();
    }
  };

  return (
    <AnimatedPressable
      {...props}
      accessibilityRole={props.accessibilityRole ?? "button"}
      accessibilityState={{
        disabled: !!disabled,
        ...props.accessibilityState,
      }}
      disabled={disabled}
      onPressIn={(event) => {
        pressed.value = withTiming(
          1,
          reduceMotion ? { duration: 0 } : STATE_CHANGE,
        );
        if (!disabled) fireHaptic();
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        pressed.value = withTiming(
          0,
          reduceMotion ? { duration: 0 } : STATE_CHANGE,
        );
        onPressOut?.(event);
      }}
      style={[
        styles.pressable,
        disabled && styles.disabled,
        style,
      ]}
    >
      {/* Tint sits behind children so card/button content stays visible on press (Stitch background hover). */}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: overlayRadius ?? theme.radius.md,
            backgroundColor: overlayColor ?? theme.colors.surfaceContainerLow,
          },
          pressStyle,
        ]}
      />
      {children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    overflow: "hidden",
  },
  disabled: {
    opacity: 0.5,
  },
});

export default PressableSurface;
