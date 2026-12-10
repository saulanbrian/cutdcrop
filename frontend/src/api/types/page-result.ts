import { InfiniteData } from "@tanstack/react-query"

export type PageResult<T> = {
  results: T[];
  next?: number
}

/** An infinite query's data for a paged list. */
export type PageData<T> = InfiniteData<PageResult<T>>
