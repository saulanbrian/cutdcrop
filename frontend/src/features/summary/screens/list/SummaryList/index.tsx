import { FlashList, type FlashListProps } from "@shopify/flash-list";
import { Summary } from "@/src/api/types/summary";
import { PressableScale } from "@/src/components/ui";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import SummaryListItem from "./ListItem";

type SummaryListProps = Pick<
  FlashListProps<Summary>,
  | "data"
  | "onRefresh"
  | "refreshing"
  | "onEndReached"
  | "onLayout"
  | "ListHeaderComponent"
  | "ListEmptyComponent"
  | "ListFooterComponent"
> & {
  onPressSummary?: (summary: Summary) => void;
};

function SummaryList({
  data,
  onPressSummary,
  ...flashListProps
}: SummaryListProps) {
  const { theme } = useUnistyles();
  const lastIndex = (data?.length ?? 0) - 1;

  return (
    <FlashList
      {...flashListProps}
      data={data}
      extraData={data}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={theme.size.summaryRowEstimate}
      decelerationRate={0.5}
      contentContainerStyle={styles.listContent}
      renderItem={({ item: summary, index }) => (
        <PressableScale
          accessibilityRole="button"
          clip={false}
          disabled={!onPressSummary}
          feedback="row"
          haptic="selection"
          onPress={() => onPressSummary?.(summary)}
          overlayRadius={theme.radius.card}
        >
          <SummaryListItem summary={summary} last={index === lastIndex} />
        </PressableScale>
      )}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  listContent: {
    paddingHorizontal: theme.space.page,
    paddingTop: theme.space.page,
    paddingBottom: theme.space.lg,
  },
}));

export default SummaryList;
