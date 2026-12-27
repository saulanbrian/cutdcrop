import {
  BottomSheetFooter,
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetBackdropProps,
  type BottomSheetFooterProps,
} from "@gorhom/bottom-sheet";
import { SheetBackdrop } from "@/src/components/ui";
import { useCallback } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import Footer from "./Footer";
import Header from "./Header";
import SummaryPicker from "./SummaryPicker";
import { useAvailableSummaries } from "./hooks/use-available-summaries";
import { useCreateQuiz } from "./hooks/use-create-quiz";
import { useQuizCreationSheet } from "./hooks/use-quiz-creation-sheet";

const SHEET_SNAP_POINTS = ["40%", "56%", "92%"];
const INITIAL_SNAP_INDEX = 1;

function QuizCreationScreen() {
  const { bottom } = useSafeAreaInsets();
  const { theme } = useUnistyles();
  const footerInset = Math.max(bottom, theme.space.xl);

  const {
    summaries,
    selectedSummary,
    selectedSummaryId,
    selectSummary,
    hasNextPage,
    isFetchingNextPage,
    loadMore,
  } = useAvailableSummaries();

  const {
    sheetRef,
    topInset,
    handleHostLayout,
    close,
    handleDismiss,
    handleCreated,
  } = useQuizCreationSheet();

  const { status, generate } = useCreateQuiz({
    summary: selectedSummary,
    onCreated: handleCreated,
    onClose: close,
  });

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <SheetBackdrop animatedIndex={props.animatedIndex} onDismiss={close} />
    ),
    [close],
  );

  const renderFooter = useCallback(
    (props: BottomSheetFooterProps) => (
      <BottomSheetFooter {...props} bottomInset={footerInset}>
        <Footer
          isEmpty={summaries.length === 0}
          disabled={!selectedSummary}
          status={status}
          onSubmit={generate}
        />
      </BottomSheetFooter>
    ),
    [footerInset, summaries.length, selectedSummary, status, generate],
  );

  return (
    <View style={styles.host} onLayout={handleHostLayout}>
      <BottomSheetModal
        ref={sheetRef}
        index={INITIAL_SNAP_INDEX}
        snapPoints={SHEET_SNAP_POINTS}
        enableDynamicSizing={false}
        enablePanDownToClose
        topInset={topInset}
        backdropComponent={renderBackdrop}
        footerComponent={renderFooter}
        handleIndicatorStyle={styles.handleIndicator}
        handleStyle={styles.handle}
        backgroundStyle={styles.sheetBackground}
        onDismiss={handleDismiss}
      >
        <BottomSheetView style={styles.sheetContent}>
          <Header onClose={close} />
          <SummaryPicker
            summaries={summaries}
            selectedSummaryId={selectedSummaryId}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={loadMore}
            onSelectSummary={(summary) => selectSummary(summary.id)}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  host: {
    flex: 1,
    backgroundColor: "transparent",
  },
  handle: {
    paddingTop: theme.space.xs,
    paddingBottom: theme.space.xs,
  },
  handleIndicator: {
    width: theme.size.cardIcon,
    backgroundColor: theme.colors.outlineVariant,
  },
  sheetBackground: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radius.lg,
    borderTopRightRadius: theme.radius.lg,
  },
  sheetContent: {
    flex: 1,
    gap: theme.space.lg,
    paddingHorizontal: theme.space.page,
    paddingTop: theme.space.xs,
  },
}));

export default QuizCreationScreen;
