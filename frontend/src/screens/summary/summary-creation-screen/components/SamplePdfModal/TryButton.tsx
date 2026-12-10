import { ActionButton, TransparentModalViewRef } from "@/src/components/ui";
import { useSummaryCache } from "@/src/api/cache/summary";
import { insertSummary } from "@/src/api/services/summary";
import { requestSummary } from "@/src/api/server/summary";
import { Summary } from "@/src/api/types/summary";
import { useMutation } from "@tanstack/react-query";
import { useNavigation } from "@react-navigation/native";
import { RefObject, useCallback } from "react";
import Toast from "react-native-toast-message";

type TryButtonProps = {
  modalRef: RefObject<TransparentModalViewRef | null>;
}

const TryButton = ({ modalRef }: TryButtonProps) => {

  const summaryCache = useSummaryCache()
  const navigation = useNavigation()

  const { status, mutate } = useMutation<Summary>({
    mutationFn: async () =>
      await insertSummary({
        description: null,
        title: "sample pdf",
        document_url: "sample.pdf",
        cover_url: null,
      }),
    onSuccess: summary => {
      summaryCache.insert(summary)
      requestForSummary(summary.id)
      modalRef.current?.toggle()
      navigation.goBack()
    },
    onError: e => {
      Toast.show({
        type: "error",
        text1: "couldn't create summary",
        text2: e.message,
      })
    }
  })

  const requestForSummary = useCallback(async (id: string) => {
    try {
      await requestSummary(id)
    } catch {
      summaryCache.markError(id)
    }
  }, [summaryCache])

  return <ActionButton
    onPress={() => mutate()}
    title={"Try it now"}
    status={status}
    pendingText={"Creating summary..."}
  />
}

export default TryButton
