import { InfiniteData, useQueryClient } from "@tanstack/react-query";
import { PageResult } from "@/src/api/types/page-result";

type InfiniteQueryData<T> = InfiniteData<PageResult<T>>;

export function mapInfiniteDataResult<T>(data: InfiniteQueryData<T>): T[] {
  const sum: T[] = [];

  data.pages.forEach((page) => {
    page.results.forEach((res) => {
      sum.push(res);
    });
  });

  return sum;
}

function addDataToTop<T>({
  data,
  dataToAdd,
}: {
  data: InfiniteQueryData<T>;
  dataToAdd: T;
}): InfiniteQueryData<T> {
  return {
    ...data,
    pages: data.pages.map((page, i) => ({
      ...page,
      results: i === 0 ? [dataToAdd, ...page.results] : page.results,
    })),
  };
}

function updateDataById<T>({
  data,
  id,
  updateFields,
}: {
  data: InfiniteQueryData<T>;
  id: string;
  updateFields: Partial<T>;
}): InfiniteQueryData<T> {
  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      results: page.results.map((res) =>
        (res as { id: string }).id === id ? { ...res, ...updateFields } : res,
      ),
    })),
  };
}

function removeDataById<T extends { id: string }>({
  data,
  id,
}: {
  data: InfiniteQueryData<T>;
  id: string;
}): InfiniteQueryData<T> {
  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      results: page.results.filter((res) => res.id !== id),
    })),
  };
}

type QueryUpdaterCommonProps<T> = {
  id: string;
  newData: T;
  queryKey: string[];
  updateFields: Partial<T>;
};

export function useQueryUpdater<T extends { id: string }>() {
  const queryClient = useQueryClient();

  function insertIntoInfiniteQuery({
    newData,
    queryKey,
  }: Pick<QueryUpdaterCommonProps<T>, "newData" | "queryKey">) {
    queryClient.setQueryData<InfiniteQueryData<T>>(queryKey, (data) => {
      if (!data) return;
      const mappedData = mapInfiniteDataResult(data);
      if (mappedData.find((oldData) => oldData.id === newData.id)) return;
      return addDataToTop({ data, dataToAdd: newData });
    });
  }

  function updateDataFromInfiniteQuery({
    id,
    queryKey,
    updateFields,
  }: Omit<QueryUpdaterCommonProps<T>, "newData">) {
    queryClient.setQueryData<InfiniteQueryData<T>>(queryKey, (data) => {
      if (!data) return;
      return updateDataById({ data, updateFields, id });
    });
  }

  function removeDataFromInfiniteQuery({
    id,
    queryKey,
  }: Omit<QueryUpdaterCommonProps<T>, "newData" | "updateFields">) {
    queryClient.setQueryData<InfiniteQueryData<T>>(queryKey, (data) => {
      if (!data) return;
      return removeDataById({ data, id });
    });
  }

  return {
    updateDataFromInfiniteQuery,
    insertIntoInfiniteQuery,
    removeDataFromInfiniteQuery,
  };
}
