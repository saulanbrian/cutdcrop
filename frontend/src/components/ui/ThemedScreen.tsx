import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { View, ViewProps } from "react-native";
import ErrorBoundary from "react-native-error-boundary";
import { StyleSheet } from "react-native-unistyles";

type ThemedScreenProps = ViewProps & {
  center?: boolean
}

function ThemedScreen({
  style,
  center,
  ...props
}: ThemedScreenProps) {

  const { reset } = useQueryErrorResetBoundary()

  return (
    <ErrorBoundary onError={reset}>
      <View style={[styles.container, center && styles.centered, style]} {...props} />
    </ErrorBoundary>
  )
}


const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
    backgroundColor: theme.colors.canvas
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
}))

export default ThemedScreen
