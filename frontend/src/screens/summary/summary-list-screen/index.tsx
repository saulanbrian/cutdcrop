import { LoadingScreen, ThemedScreen } from "@/src/components/ui";
import { Suspense } from "react";
import { StyleSheet } from "react-native-unistyles";
import SummaryList from "@/src/components/summary/SummaryList";

function SummaryListScreen() {
  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <SummaryList />
      </Suspense>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create(() => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
}));

export default SummaryListScreen;
