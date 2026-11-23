import ThemedScreen from "./ThemedScreen";
import ThemedText from "./ThemedText";
import { StyleSheet } from "react-native-unistyles";

function ErrorScreen() {
  return (
    <ThemedScreen center>
      <ThemedText variant="title3">Something went wrong</ThemedText>
      <ThemedText tone="secondary" style={styles.hint}>
        Pull back and try again.
      </ThemedText>
    </ThemedScreen>
  )
}

const styles = StyleSheet.create(theme => ({
  hint: {
    marginTop: theme.space.sm,
  },
}))

export default ErrorScreen
