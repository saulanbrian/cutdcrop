import { ThemedScreen } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";
import ListSection from "./ListSection";

function SummaryListScreen() {
  return (
    <ThemedScreen style={styles.screen}>
      <ListSection />
    </ThemedScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
});

export default SummaryListScreen;
