import { useEffect, useRef } from "react"
import { supabase } from "@/supabase/client"

type RealtimeRow = Record<string, unknown>

export type RealtimeHandlers<Row extends RealtimeRow = RealtimeRow> = {
  insert?: (row: Row) => void
  update?: (row: Row) => void
  remove: (id: string) => void
}

type RealtimeQuerySyncProps<Row extends RealtimeRow> = {
  table: string
  handlers: RealtimeHandlers<Row>
}

export function useRealtimeQuerySync<
  Row extends RealtimeRow = RealtimeRow,
>({ table, handlers }: RealtimeQuerySyncProps<Row>) {
  const handlersRef = useRef<RealtimeHandlers<Row>>(handlers)

  useEffect(() => {
    handlersRef.current = handlers
  })

  useEffect(() => {
    const channel = supabase
      .channel(`${table}:all`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        ({ eventType, new: newRow, old: oldRow }) => {
          const current = handlersRef.current
          const row = newRow as Row

          switch (eventType) {
            case "INSERT":
              current.insert?.(row)
              break

            case "UPDATE":
              current.update?.(row)
              break

            case "DELETE":
              current.remove(String((oldRow as RealtimeRow).id))
              break
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [table])
}
