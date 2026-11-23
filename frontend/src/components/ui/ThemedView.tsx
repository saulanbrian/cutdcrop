import { forwardRef } from "react";
import { View, ViewProps } from "react-native";
import Animated from "react-native-reanimated";
import { StyleSheet } from "react-native-unistyles";

export type ThemedSurface = "canvas" | "surface" | "raised"

export type ThemedViewProps = ViewProps & {
  level?: ThemedSurface
}

const ThemedView = forwardRef<View, ThemedViewProps>(function ThemedView({
  style,
  level = "canvas",
  ...props
}, ref) {

  return <View style={[styles.container, styles[level], style]} {...props} ref={ref} />
})

export const AnimatedThemedView = Animated.createAnimatedComponent(ThemedView)
export default ThemedView

const styles = StyleSheet.create(theme => ({
  container: {
    backgroundColor: theme.colors.canvas,
  },
  canvas: {
    backgroundColor: theme.colors.canvas,
  },
  surface: {
    backgroundColor: theme.colors.surface,
  },
  raised: {
    backgroundColor: theme.colors.raised,
  },
}))
