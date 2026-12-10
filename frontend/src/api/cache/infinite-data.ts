import { PageData } from "@/src/api/types/page-result"

export function mapInfiniteDataResult<T>(data: PageData<T>): T[] {
  return data.pages.flatMap(page => page.results)
}

export function insertAtTop<T>(data: PageData<T>, row: T): PageData<T> {
  return {
    ...data,
    pages: data.pages.map((page, i) => ({
      ...page,
      results: i === 0 ? [row, ...page.results] : page.results,
    })),
  }
}

export function updateRow<T extends { id: string }>(
  data: PageData<T>,
  id: string,
  fields: Partial<T>,
): PageData<T> {
  return {
    ...data,
    pages: data.pages.map(page => ({
      ...page,
      results: page.results.map(row =>
        row.id === id ? { ...row, ...fields } : row,
      ),
    })),
  }
}

export function removeRow<T extends { id: string }>(
  data: PageData<T>,
  id: string,
): PageData<T> {
  return {
    ...data,
    pages: data.pages.map(page => ({
      ...page,
      results: page.results.filter(row => row.id !== id),
    })),
  }
}
