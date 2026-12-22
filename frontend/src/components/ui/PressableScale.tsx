/* eslint-disable react-hooks/immutability -- Reanimated SharedValues intentionally mutate .value. */
import { ReactNode } from "react";
import {
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { press } from "@/src/theme";
import { useReduceMotion } from "./use-reduce-motion";

export type PressFeedback = keyof typeof press.scale
export type PressHaptic = "impact" | "selection" | "none"

export type PressableScaleProps = Omit<PressableProps, "style" | "children"> & {
  children?: ReactNode
  feedback?: PressFeedback
  haptic?: PressHaptic
  /** Set false when the surface shows its own shadow; overflow clipping hides it. */
  clip?: boolean
  /** Corner radius of the press overlay. Match the surface when `clip` is false. */
  overlayRadius?: number
  style?: StyleProp<ViewStyle>
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

function PressableScale({
  children,
  feedback = "button",
  haptic = "impact",
  clip = true,
  overlayRadius = 0,
  style,
  disabled,
  onPressIn,
  onPressOut,
  ...props
}: PressableScaleProps) {

  const { theme } = useUnistyles()
  const reduceMotion = useReduceMotion()

  const scale = useSharedValue(1)
  const overlay = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlay.value,
  }))

  const fireHaptic = () => {
    if (haptic === "impact") {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
    } else if (haptic === "selection") {
      void Haptics.selectionAsync()
    }
  }

  return (
    <AnimatedPressable
      {...props}
      disabled={disabled}
      style={[styles.pressable, !clip && styles.noClip, style, animatedStyle]}
      onPressIn={(event) => {
        scale.value = withSpring(
          reduceMotion ? 1 : press.scale[feedback],
          press.spring,
        )
        overlay.value = withTiming(1, { duration: 90 })
        if (!disabled) fireHaptic()
        onPressIn?.(event)
      }}
      onPressOut={(event) => {
        scale.value = withSpring(1, press.release)
        overlay.value = withTiming(0, { duration: 160 })
        onPressOut?.(event)
      }}
    >
      {children}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { borderRadius: overlayRadius },
          styles.overlay,
          { backgroundColor: theme.colors.pressedOverlay },
          overlayStyle,
        ]}
      />
    </AnimatedPressable>
  )
}

const styles = StyleSheet.create({
  pressable: {
    overflow: "hidden",
  },
  noClip: {
    overflow: "visible",
  },
  overlay: {
    overflow: "hidden",
  },
})

export default PressableScale
