import { PickRow, ThemedButton } from "@/src/components/ui";
import getFileSize from "@/src/utils/file-system/get-file-size";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { decode } from "base64-arraybuffer";
import * as DocumentPicket from "expo-document-picker"
import * as FileSystem from "expo-file-system/legacy"
import { useCallback } from "react";
import Toast from "react-native-toast-message";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { MutationStatus } from "@tanstack/react-query";
import { CreationDocument } from "../hooks/use-summary-creation-form";
import { formatFileSize } from "../utils/format-file-size";

const MaxDocumentSize = 5 * 1024 * 1024

type DocumentInputProps = {
  document: CreationDocument | null;
  onChange: (document: CreationDocument | null) => void;
  onTrySample: () => void;
  sampleStatus: MutationStatus;
  onPreview: (document: CreationDocument) => void;
}

function DocumentInput({ document, onChange, onTrySample, sampleStatus, onPreview }: DocumentInputProps) {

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
    onPreview({
      file: documentAsArrayBuffer,
      title: chosenDocument.name,
      meta: size ? `${formatFileSize(size)} · PDF` : "PDF",
      uri: chosenDocument.uri,
    })

  }, [onPreview])

  return (
    <PickRow
      accessibilityLabel={document ? "Remove PDF" : "Add PDF"}
      caption={document?.meta ?? (document ? "Tap to remove" : "Tap to browse · Up to 5 MB")}
      icon={
        <Ionicons
          name={document ? "document-text" : "cloud-upload-outline"}
          size={theme.size.icon.md}
          color={theme.colors.primary}
        />
      }
      onPress={() => (document ? onChange(null) : pickDocument())}
      title={document?.title ?? "Add a PDF"}
      trailing={
        document ? (
          <Ionicons
            name="close-circle-outline"
            size={theme.size.icon.lg}
            color={theme.colors.outline}
          />
        ) : undefined
      }
      variant={document ? "row" : "slot"}
      footer={!document ? (
        <ThemedButton
          variant="secondary"
          haptic="selection"
          loading={sampleStatus === "pending"}
          icon={sampleStatus === "pending" ? undefined : (
            <MaterialIcons
              name="auto-awesome"
              size={theme.size.icon.sm}
              color={theme.colors.primary}
            />
          )}
          title="Try a sample PDF"
          textVariant="labelMd"
          textTone="brand"
          overlayRadius={theme.radius.full}
          onPress={onTrySample}
          style={styles.sampleButton}
        />
      ) : undefined}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  sampleButton: {
    alignSelf: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    borderWidth: theme.border.outline,
    gap: theme.space.xs,
    minHeight: 0,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xxs,
  },
}))

export default DocumentInput
