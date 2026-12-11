import { PageResult } from "@/src/api/types/page-result";

const pageLimit = 10;

type PageQuery<T> = (range: { from: number; to: number }) => PromiseLike<{
  data: T[] | null;
  error: unknown;
}>;

/**
 * Reads one page of a list. It fetches 11 rows to know if a next page exists,
 * then returns 10. The only place that knows the page size.
 */
export async function fetchPage<T>(
  query: PageQuery<T>,
  page: number,
): Promise<PageResult<T>> {
  const from = (page - 1) * pageLimit;
  const to = page * pageLimit;

  const { data, error } = await query({ from, to });

  if (error) throw error;

  const rows = data ?? [];
  const hasNextPage = rows.length > pageLimit;

  return {
    results: hasNextPage ? rows.slice(0, pageLimit) : rows,
    next: hasNextPage ? page + 1 : undefined,
  };
}
