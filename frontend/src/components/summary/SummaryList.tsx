import { FlashList } from "@shopify/flash-list";
import { useState } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import {
  EmptyQueryScreen,
  PressableScale,
  ThemedText,
} from "@/src/components/ui";
import SummaryCard from "@/src/components/summary/SummaryCard";
import { mapInfiniteDataResult } from "@/src/api/cache/infinite-data";
import { useGetSummaries } from "@/src/api/queries/summary";
import { Summary } from "@/src/api/types/summary";

function SummaryList({
  onPressSummary,
  summaryStyle,
  summaryPressable,
}: {
  onPressSummary?: (summary: Summary) => void;
  summaryStyle?: (summary: Summary) => StyleProp<ViewStyle>;
  summaryPressable?: (summary: Summary) => boolean;
}) {
  const { theme } = useUnistyles();
  const { data, hasNextPage, refetch, isRefetching, fetchNextPage } =
    useGetSummaries();

  const summaries = mapInfiniteDataResult(data);

  const [height, setHeight] = useState(0);

  return (
    <FlashList
      data={summaries}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={123}
      decelerationRate={0.5}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={styles.summaryContainer}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
      onRefresh={refetch}
      refreshing={isRefetching}
      onEndReached={() => hasNextPage && fetchNextPage()}
      renderItem={({ item: summary }) => (
        <PressableScale
          accessibilityRole="button"
          clip={false}
          disabled={
            !onPressSummary ||
            (!!summaryPressable && !summaryPressable(summary))
          }
          feedback="row"
          haptic="selection"
          onPress={() => onPressSummary?.(summary)}
          overlayRadius={theme.radius.lg}
          style={summaryStyle?.(summary)}
        >
          <SummaryCard {...summary} />
        </PressableScale>
      )}
      ListEmptyComponent={
        <EmptyQueryScreen queryName={"summary"} style={{ height }}>
          <EmptyQueryScreen.Message />
          <ThemedText tone="secondary" style={styles.emptyHint}>
            {"You don't have a summary yet."}
          </ThemedText>
        </EmptyQueryScreen>
      }
      ListFooterComponent={
        summaries.length > 0 && !hasNextPage ? (
          <ThemedText
            variant="caption"
            tone="tertiary"
            style={styles.endMessage}
          >
            No more summaries
          </ThemedText>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  separator: {
    height: theme.space.md,
  },
  summaryContainer: {
    padding: theme.space.lg,
  },
  emptyHint: {
    textAlign: "center",
    marginTop: theme.space.sm,
  },
  endMessage: {
    alignSelf: "center",
    padding: theme.space.md,
  },
}));

export default SummaryList;
