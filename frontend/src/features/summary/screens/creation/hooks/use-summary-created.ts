import { useSummaryCache } from "@/src/api/cache/summary";
import { requestSummary } from "@/src/api/server/summary";
import { Summary } from "@/src/api/types/summary";
import { useRouter } from "expo-router";
import { useCallback } from "react";

/**
 * What happens once a summary row exists: it shows up in the list at once,
 * the server starts building it, and the user lands on the success screen.
 */
export function useSummaryCreated() {
  const router = useRouter();
  const summaryCache = useSummaryCache();

  const requestForSummary = useCallback(
    async (id: string) => {
      try {
        await requestSummary(id);
      } catch {
        summaryCache.markError(id);
      }
    },
    [summaryCache],
  );

  return useCallback(
    (summary: Summary) => {
      summaryCache.insert(summary);
      requestForSummary(summary.id);
      router.replace("/creation-success/summary");
    },
    [requestForSummary, router, summaryCache],
  );
}
