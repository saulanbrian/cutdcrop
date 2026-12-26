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

  const [selectedId, setSelectedId] = useState<string | undefined>();
  // Keep the selection empty until the user chooses a summary. If a selected
  // summary disappears from the current list, the quiz action becomes disabled.
  const selectedSummary = summaries.find(
    (summary) => summary.id === selectedId,
  );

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
