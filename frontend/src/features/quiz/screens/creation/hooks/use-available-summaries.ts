import { mapInfiniteDataResult } from "@/src/api/cache/infinite-data";
import { useGetSummaries } from "@/src/api/queries/summary";
import { useCallback, useMemo, useState } from "react";

export function useAvailableSummaries() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useGetSummaries();

  const summaries = useMemo(
    () =>
      mapInfiniteDataResult(data).filter(
        (summary) => summary.status === "success" && !summary.quizId,
      ),
    [data],
  );

  const [selectedId, setSelectedId] = useState<string | undefined>(
    () => summaries[0]?.id,
  );
  // Derive from the current list so a summary removed by a cache update falls
  // back to the first available one instead of leaving the selection blank.
  const selectedSummary =
    summaries.find((summary) => summary.id === selectedId) ?? summaries[0];

  const selectSummary = useCallback((id: string) => setSelectedId(id), []);

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return {
    summaries,
    selectedSummary,
    selectedSummaryId: selectedSummary?.id,
    selectSummary,
    hasNextPage: !!hasNextPage,
    isFetchingNextPage,
    loadMore,
  };
}
