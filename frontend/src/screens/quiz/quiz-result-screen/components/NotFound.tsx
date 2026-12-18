import { ThemedText } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

function NotFound() {
  return (
    <View style={styles.notFound}>
      <ThemedText variant="title2">No attempts yet</ThemedText>
      <ThemedText variant="subhead" tone="secondary" style={styles.notFoundHint}>
        Finish the quiz first to see your review.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.space.sm,
  },
  notFoundHint: {
    textAlign: "center",
  },
}));

export default NotFound;
