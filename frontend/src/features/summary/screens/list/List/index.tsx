import { FlashList, type FlashListProps } from "@shopify/flash-list";
import { Summary } from "@/src/api/types/summary";
import { StyleSheet } from "react-native-unistyles";
import ListItem from "./ListItem";

type ListProps = Pick<
  FlashListProps<Summary>,
  | "data"
  | "onRefresh"
  | "refreshing"
  | "onEndReached"
  | "onLayout"
  | "ListHeaderComponent"
  | "ListEmptyComponent"
> & {
  expandedSummaryId: string | null;
  onToggleSummary: (summary: Summary) => void;
};

function List({
  data,
  expandedSummaryId,
  onToggleSummary,
  ...flashListProps
}: ListProps) {
  const lastIndex = (data?.length ?? 0) - 1;

  return (
    <FlashList
      {...flashListProps}
      data={data}
      extraData={[data, expandedSummaryId]}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      decelerationRate={0.5}
      contentContainerStyle={styles.listContent}
      renderItem={({ item: summary, index }) => (
        <ListItem
          summary={summary}
          last={index === lastIndex}
          expanded={expandedSummaryId === summary.id}
          onToggle={() => onToggleSummary(summary)}
        />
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

export default List;
