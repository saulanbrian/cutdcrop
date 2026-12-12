import { insertSummary } from "@/src/api/services/summary";
import { uploadCover, uploadDocument } from "@/src/api/storage/summary_bucket";
import { Summary } from "@/src/api/types/summary";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";
import Toast from "react-native-toast-message";
import { CreationCover, CreationDocument } from "./use-summary-creation-form";

type UseSubmitSummaryArgs = {
  title: string;
  description: string;
  cover: CreationCover | null;
  document: CreationDocument | null;
  onSummaryCreated: (summary: Summary) => void;
};

export function useSubmitSummary({
  title,
  description,
  cover,
  document,
  onSummaryCreated,
}: UseSubmitSummaryArgs) {
  const { status, mutate } = useMutation<Summary>({
    mutationFn: async () => {
      const {
        data: documentUploaded,
        error: documentUploadError,
        uri: documentUrl,
      } = await uploadDocument({
        document: document!.file,
        documentTitle: document!.title,
        summaryTitle: title,
      });
      if (documentUploadError || !documentUploaded || !documentUrl) {
        throw (
          documentUploadError ||
          new Error("An error has occured upon uploading document")
        );
      }

      let coverUrl: string | null = null;

      if (cover?.file && cover?.fileName) {
        const { uri } = await uploadCover({
          cover: cover.file,
          coverName: cover.fileName,
          summaryTitle: title,
        });
        coverUrl = uri;
      }
      //can ignore error because cover_url is an optional field
      //and it will be editable in case upload doesnt work

      const data = await insertSummary({
        title,
        description: description.trim() === "" ? null : description,
        document_url: documentUrl,
        cover_url: coverUrl,
      });

      return data;
    },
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

  const handleSubmit = useCallback(() => {
    if (document && title) {
      mutate();
    }
  }, [document, title, mutate]);

  return { status, handleSubmit };
}
