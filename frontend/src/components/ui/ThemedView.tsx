import { forwardRef } from "react";
import { View, ViewProps } from "react-native";
import type { ViewInstance } from "react-native";
import Animated from "react-native-reanimated";
import { StyleSheet } from "react-native-unistyles";

export type ThemedSurface = "canvas" | "surface" | "raised"

export type ThemedViewProps = ViewProps & {
  level?: ThemedSurface
}

const ThemedView = forwardRef<ViewInstance, ThemedViewProps>(function ThemedView({
  style,
  level = "canvas",
  ...props
}, ref) {

  return <View style={[styles.container, styles[level], style]} {...props} ref={ref} />
})

export const AnimatedThemedView = Animated.createAnimatedComponent(ThemedView)

const styles = StyleSheet.create(theme => ({
  container: {
    backgroundColor: theme.colors.background,
  },
  canvas: {
    backgroundColor: theme.colors.background,
  },
  surface: {
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  raised: {
    backgroundColor: theme.colors.surfaceContainerLowest,
  },
}))

export default ThemedView
