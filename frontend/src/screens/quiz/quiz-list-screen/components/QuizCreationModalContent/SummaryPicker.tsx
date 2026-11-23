import { Summary } from "@/src/api/types/summary";
import { useGetSummaries } from "@/src/api/queries/summary";
import { mapInfiniteDataResult } from "@/src/api/utils/map-infinite-data-result";
import { LoadingScreen, PressableScale, ThemedText, ThemedView } from "@/src/components/ui";
import { SummaryCardBase } from "@/src/components/summary/SummaryCard";
import SummaryList from "@/src/components/summary/SummaryList";
import SummaryContextProvider from "@/src/context/summary/SummaryContext";
import { Suspense, useMemo } from "react";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { MODAL_HEIGHT, MODAL_WIDTH } from "./constants";

function SummaryPicker({
  onPickSummary,
}: {
  onPickSummary: (summary: Summary) => void;
}) {

  const { theme } = useUnistyles()

  return (
    <ThemedView style={styles.summaryListModalContainer} level="raised">
      <Suspense fallback={<LoadingScreen />}>
        <SummaryList
          estimatedItemSize={222}
          decelerationRate="normal"
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.listEmptyComponent}>
              <ThemedText tone="secondary" style={styles.listEmptyText}>
                {"You don't have a summary yet. Create one to generate a quiz."}
              </ThemedText>
            </View>
          }
          ListFooterComponent={SummaryListFooter}
          renderItem={({ item }) => {
            const disabled = !!item.quizId || item.status !== "success"
            return (
              <SummaryContextProvider {...item}>
                <PressableScale
                  accessibilityRole="button"
                  clip={false}
                  disabled={disabled}
                  feedback="row"
                  haptic="selection"
                  onPress={() => onPickSummary(item)}
                  overlayRadius={theme.radius.lg}
                  style={[styles.summaryPickable, disabled && styles.summaryPickableDisabled]}
                >
                  <SummaryCardBase />
                </PressableScale>
              </SummaryContextProvider>
            )
          }}
        />
      </Suspense>
    </ThemedView>
  );
}

const SummaryListFooter = () => {
  const { data } = useGetSummaries();

  const summaries = useMemo(() => {
    return mapInfiniteDataResult(data);
  }, [data]);

  if (summaries.length < 1) return null;

  return (
    <ThemedText variant="caption" tone="tertiary" style={styles.endMessage}>
      No more summaries
    </ThemedText>
  );
};

const styles = StyleSheet.create((theme) => ({
  summaryPickable: {
    opacity: 1,
    borderRadius: theme.radius.lg,
  },
  summaryPickableDisabled: {
    opacity: 0.5,
  },
  listContent: {
    paddingVertical: theme.space.sm,
  },
  listEmptyText: {
    textAlign: "center",
  },
  endMessage: {
    alignSelf: "center",
    padding: theme.space.md,
  },
  listEmptyComponent: {
    height: MODAL_HEIGHT * 0.8,
    justifyContent: "center",
    paddingHorizontal: theme.space.xl,
  },
  separator: {
    height: theme.space.md,
  },
  summaryListModalContainer: {
    width: MODAL_WIDTH,
    height: MODAL_HEIGHT,
    borderRadius: theme.radius.xl,
    borderCurve: "continuous",
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    boxShadow: theme.elevation.overlay,
  },
}));

export default SummaryPicker;
