import { mapInfiniteDataResult } from "@/src/api/cache/infinite-data";
import { useGetSummaries } from "@/src/api/queries/summary";
import { Summary } from "@/src/api/types/summary";
import List from "./List";
import {
  EmptyQueryScreen,
  FilterChipOption,
  ListHeader,
  ThemedText,
} from "@/src/components/ui";
import { useMemo, useState } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type SummaryFilter = "all" | "processing" | "ready" | "failed";

const EMPTY_COPY: Record<Exclude<SummaryFilter, "all">, string> = {
  processing: "No summaries are in progress.",
  ready: "No ready summaries yet.",
  failed: "No failed summaries.",
};

const SUMMARY_FILTER_MATCHERS: Record<
  SummaryFilter,
  (summary: Summary) => boolean
> = {
  all: () => true,
  processing: (summary) => summary.status === "pending",
  ready: (summary) => summary.status === "success",
  failed: (summary) => summary.status === "error",
};

function filterSummaries(summaries: Summary[], filter: SummaryFilter) {
  return summaries.filter(SUMMARY_FILTER_MATCHERS[filter]);
}

function ListSection() {
  const { theme } = useUnistyles();
  const { data, hasNextPage, refetch, isRefetching, fetchNextPage } =
    useGetSummaries();

  const summaries = useMemo(() => mapInfiniteDataResult(data), [data]);

  const [height, setHeight] = useState(0);
  const [filter, setFilter] = useState<SummaryFilter>("all");
  const [expandedSummaryId, setExpandedSummaryId] = useState<string | null>(
    null,
  );

  const chips: FilterChipOption<SummaryFilter>[] = useMemo(
    () => [
      { key: "all", label: "All", count: summaries.length },
      {
        key: "processing",
        label: "Summarizing",
        count: filterSummaries(summaries, "processing").length,
      },
      {
        key: "ready",
        label: "Ready",
        count: filterSummaries(summaries, "ready").length,
      },
      {
        key: "failed",
        label: "Needs attention",
        count: filterSummaries(summaries, "failed").length,
      },
    ],
    [summaries],
  );

  const filtered = useMemo(
    () => filterSummaries(summaries, filter),
    [filter, summaries],
  );

  return (
    <List
      data={filtered}
      expandedSummaryId={expandedSummaryId}
      onToggleSummary={(summary) =>
        setExpandedSummaryId((current) =>
          current === summary.id ? null : summary.id,
        )
      }
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
      onRefresh={refetch}
      refreshing={isRefetching}
      onEndReached={() => hasNextPage && fetchNextPage()}
      ListHeaderComponent={
        <ListHeader
          title="Summaries"
          meta={`${summaries.length} ${
            summaries.length === 1 ? "document" : "documents"
          }`}
          chips={chips}
          filter={filter}
          onFilterChange={(next) => {
            setFilter(next);
            setExpandedSummaryId(null);
          }}
        />
      }
      ListEmptyComponent={
        summaries.length === 0 ? (
          <EmptyQueryScreen
            queryName={"summary"}
            style={{
              height: Math.max(
                height - theme.size.emptyList.offset,
                theme.size.emptyList.minHeight,
              ),
            }}
          >
            <EmptyQueryScreen.Message />
            <ThemedText tone="secondary" style={styles.emptyHint}>
              {"You don't have a summary yet."}
            </ThemedText>
          </EmptyQueryScreen>
        ) : filter !== "all" ? (
          <ThemedText variant="bodyMd" tone="secondary" style={styles.emptyText}>
            {EMPTY_COPY[filter]}
          </ThemedText>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  emptyHint: {
    textAlign: "center",
    marginTop: theme.space.sm,
  },
  emptyText: {
    textAlign: "center",
    paddingVertical: theme.space.xxl,
  },
}));

export default ListSection;
