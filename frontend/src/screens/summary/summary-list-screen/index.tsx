import {
  LoadingScreen,
  ThemedScreen,
  TransparentModalView,
} from "@/src/components/ui";
import { Suspense, useCallback, useState } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import SummaryListSection from "./components/SummaryListSection";
import SummaryCard from "@/src/components/summary/SummaryCard";
import SummaryActions from "./components/SummaryActions";
import { Summary } from "@/src/api/types/summary";

function SummaryListScreen() {
  const [pressedSummary, setPressedSummary] = useState<Summary>();

  const clearSelection = useCallback(() => {
    setPressedSummary(undefined);
  }, []);

  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <SummaryListSection onPressSummary={setPressedSummary} />
      </Suspense>
      <TransparentModalView
        visible={!!pressedSummary}
        onBackdropPress={clearSelection}
      >
        {!!pressedSummary && (
          <View style={styles.modalContent}>
            <SummaryCard {...pressedSummary} />
            <SummaryActions
              summary={pressedSummary}
              onDismiss={clearSelection}
            />
          </View>
        )}
      </TransparentModalView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
  modalContent: {
    alignSelf: "stretch",
    gap: theme.space.md,
    padding: theme.space.lg,
  },
}));

export default SummaryListScreen;
