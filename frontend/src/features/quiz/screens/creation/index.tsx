import {
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { useCallback } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import Footer from "./Footer";
import Header from "./Header";
import SheetBackdrop from "./SheetBackdrop";
import SummaryPicker from "./SummaryPicker";
import { useAvailableSummaries } from "./hooks/use-available-summaries";
import { useCreateQuiz } from "./hooks/use-create-quiz";
import { useQuizCreationSheet } from "./hooks/use-quiz-creation-sheet";

const SHEET_SNAP_POINTS = ["35%", "65%", "92%"];
const INITIAL_SNAP_INDEX = 1;

function QuizCreationScreen() {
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
  });
  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <SheetBackdrop animatedIndex={props.animatedIndex} onDismiss={close} />
    ),
    [close],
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
          <Footer
            disabled={!selectedSummary}
            status={status}
            onSubmit={generate}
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
    paddingTop: theme.space.sm,
    paddingBottom: theme.space.sm,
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
    paddingHorizontal: theme.space.page,
  },
}));

export default QuizCreationScreen;
