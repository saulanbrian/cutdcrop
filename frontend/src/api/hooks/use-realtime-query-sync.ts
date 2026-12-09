import { useEffect, useRef } from "react";
import { supabase } from "@/supabase/client";
import { useQueryUpdater } from "@/src/api/hooks/use-query-updater";

type RealtimeQuerySyncProps = {
  table: string
  queryKey: string[]
  insert?: boolean
}

export function useRealtimeQuerySync<T extends { id: string }>({
  table,
  queryKey,
  insert = true,
}: RealtimeQuerySyncProps) {
  const updater = useQueryUpdater<T>()
  const syncRef = useRef({ updater, queryKey })

  useEffect(() => {
    syncRef.current = { updater, queryKey }
  })

  useEffect(() => {
    const channel = supabase
      .channel(`${table}:all`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        ({ eventType, new: newRow, old: oldRow }) => {
          const sync = syncRef.current

          switch (eventType) {
            case "INSERT":
              if (!insert) break
              sync.updater.insertIntoInfiniteQuery({
                newData: newRow as T,
                queryKey: sync.queryKey,
              })
              break

            case "UPDATE":
              sync.updater.updateDataFromInfiniteQuery({
                id: (newRow as T).id,
                updateFields: newRow as Partial<T>,
                queryKey: sync.queryKey,
              })
              break

            case "DELETE":
              sync.updater.removeDataFromInfiniteQuery({
                id: (oldRow as T).id,
                queryKey: sync.queryKey,
              })
              break
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [table, insert])
}
