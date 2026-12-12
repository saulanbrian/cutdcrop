import { insertSummary } from "@/src/api/services/summary";
import { Summary } from "@/src/api/types/summary";
import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

type UseTrySampleArgs = {
  onSummaryCreated: (summary: Summary) => void;
};

export const useTrySample = ({ onSummaryCreated }: UseTrySampleArgs) => {
  const { status, mutate } = useMutation<Summary>({
    mutationFn: async () =>
      await insertSummary({
        description: null,
        title: "sample pdf",
        document_url: "sample.pdf",
        cover_url: null,
      }),
    onSuccess: (summary) => {
      onSummaryCreated(summary);
    },
    onError: (e) => {
      Toast.show({
        type: "error",
        text1: "couldn't create summary",
        text2: e.message,
      });
    },
  });

  return { status, mutate };
};
