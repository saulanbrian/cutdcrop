import { ThemedScreen, TransparentModalView } from "@/src/components/ui";
import { useCallback, useState } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import SummaryListSection from "./SummaryListSection";
import SummaryCard from "../../components/SummaryCard";
import SummaryActions from "./SummaryActions";
import { Summary } from "@/src/api/types/summary";

function SummaryListScreen() {
  const [pressedSummary, setPressedSummary] = useState<Summary>();

  const clearSelection = useCallback(() => {
    setPressedSummary(undefined);
  }, []);

  return (
    <ThemedScreen style={styles.screen}>
      <SummaryListSection onPressSummary={setPressedSummary} />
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
