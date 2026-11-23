import { requestSummary } from "@/src/api/server/summary"
import { updateSummary } from "@/src/api/services/summary"
import { Ionicons } from "@expo/vector-icons"
import { useCallback } from "react"
import { useUnistyles } from "react-native-unistyles"
import ModalActionButton from "./ModalActionButton"
import { ThemedText } from "@/src/components/ui"
import { useSummary } from "@/src/context/summary/SummaryContext"




function RetryButton({
  modalDismissFn
}: {
  modalDismissFn: () => void
}) {

  const { theme } = useUnistyles()
  const { id, status } = useSummary()

  const handleRetry = useCallback(async () => {
    const { data, error } = await updateSummary({
      id,
      fields: {
        status: "pending"
      }
    })
    if (error) throw error
    requestSummary(data.id)
    modalDismissFn()
  }, [id, modalDismissFn])

  return (
    <ModalActionButton
      onPress={handleRetry}
      disabled={status !== "error"}
    >
      <Ionicons
        name={"reload"}
        size={theme.size.icon.lg}
        color={theme.colors.warning}
      />
      <ThemedText
        tone="warning"
        variant="caption"
      >
        Retry
      </ThemedText>
    </ModalActionButton>
  )
}

export default RetryButton
