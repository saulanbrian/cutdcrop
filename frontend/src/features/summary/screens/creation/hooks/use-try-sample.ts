import { getDocumentPublicUrl } from "@/src/api/storage/summary-bucket";
import getFileSize from "@/src/utils/file-system/get-file-size";
import { useMutation } from "@tanstack/react-query";
import { decode } from "base64-arraybuffer";
import * as FileSystem from "expo-file-system/legacy";
import { useCallback } from "react";
import Toast from "react-native-toast-message";
import { formatFileSize } from "../utils/format-file-size";
import { CreationDocument } from "./use-summary-creation-form";

type UseTrySampleArgs = {
  onSampleSelected: (document: CreationDocument) => void;
};

export const useTrySample = ({ onSampleSelected }: UseTrySampleArgs) => {
  const { status, mutate } = useMutation<CreationDocument>({
    mutationFn: async () => {
      const cacheUri = `${FileSystem.cacheDirectory}sample_ethics_intro.pdf`;
      const download = await FileSystem.downloadAsync(
        getDocumentPublicUrl("sample.pdf"),
        cacheUri,
      );

      if (download.status < 200 || download.status >= 300) {
        throw new Error("Couldn't download sample PDF");
      }

      const base64 = await FileSystem.readAsStringAsync(download.uri, {
        encoding: "base64",
      });
      const size = await getFileSize({ uri: download.uri });
      const file = decode(base64);
      return {
        file,
        title: "sample_ethics_intro.pdf",
        meta: size ? `${formatFileSize(size)} · PDF` : "PDF",
        uri: download.uri,
      };
    },
    onSuccess: (document) => {
      onSampleSelected(document);
    },
    onError: (e) => {
      Toast.show({
        type: "error",
        text1: "Couldn't load sample PDF",
        text2: e.message,
      });
    },
  });

  const trySample = useCallback(() => mutate(), [mutate]);

  return { status, trySample };
};
