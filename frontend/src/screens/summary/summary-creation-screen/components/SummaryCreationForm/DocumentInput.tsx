import { PickRow } from "@/src/components/ui";
import getFileSize from "@/src/utils/file-system/get-file-size";
import { Ionicons } from "@expo/vector-icons";
import { decode } from "base64-arraybuffer";
import * as DocumentPicket from "expo-document-picker"
import * as FileSystem from "expo-file-system"
import { useCallback } from "react";
import Toast from "react-native-toast-message";
import { useUnistyles } from "react-native-unistyles";
import { CreationDocument } from "@/src/screens/summary/summary-creation-screen/hooks/use-summary-creation-form";

const MaxDocumentSize = 5 * 1024 * 1024

type DocumentInputProps = {
  document: CreationDocument | null;
  onChange: (document: CreationDocument | null) => void;
}

function DocumentInput({ document, onChange }: DocumentInputProps) {

  const { theme } = useUnistyles()

  const pickDocument = useCallback(async () => {

    const { assets, canceled } = await DocumentPicket.getDocumentAsync({
      base64: false,
      multiple: false,
      type: "application/pdf",
    })

    if (canceled) return;
    if (assets.length < 1) {
      Toast.show({
        type: "error",
        text1: "Unknown error occured, please try again",
      })
      return
    }

    const chosenDocument = assets[0]
    let size = chosenDocument.size ?? null
    if (size === null) {
      size = await getFileSize({ uri: chosenDocument.uri })
    }
    if (!size || size > MaxDocumentSize) {
      Toast.show({
        type: "error",
        text1: "File is too large",
      })
      return
    }

    const b64 = await FileSystem.readAsStringAsync(
      chosenDocument.uri,
      { encoding: 'base64' }
    )
    const documentAsArrayBuffer = decode(b64)
    onChange({
      file: documentAsArrayBuffer,
      title: chosenDocument.name
    })

  }, [onChange])

  return (
    <PickRow
      accessibilityLabel={document ? "Remove PDF" : "Add PDF"}
      caption={document ? "Tap to remove" : "Up to 5 MB"}
      icon={
        <Ionicons
          name="document-text-outline"
          size={theme.size.icon.md}
          color={document ? theme.colors.brand : theme.colors.textTertiary}
        />
      }
      onPress={() => (document ? onChange(null) : pickDocument())}
      title={document?.title ?? "Add a PDF"}
      trailing={
        document ? (
          <Ionicons
            name="checkmark-circle"
            size={theme.size.icon.lg}
            color={theme.colors.success}
          />
        ) : (
          <Ionicons
            name="add"
            size={theme.size.icon.lg}
            color={theme.colors.textTertiary}
          />
        )
      }
    />
  )
}

export default DocumentInput
