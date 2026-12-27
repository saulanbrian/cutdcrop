import { ThemedButton, ThemedText } from "@/src/components/ui";
import { MaterialIcons } from "@expo/vector-icons";
import { Platform, View } from "react-native";
import { useState } from "react";
import Pdf from "react-native-pdf";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { CreationDocument } from "./hooks/use-summary-creation-form";

type PdfPreviewProps = {
  document: CreationDocument;
  onCancel: () => void;
  onUse: () => void;
};

function PdfPreview({ document, onCancel, onUse }: PdfPreviewProps) {
  const { theme } = useUnistyles();
  const [loadFailed, setLoadFailed] = useState(false);
  const [previewAttempt, setPreviewAttempt] = useState(0);

  const retryPreview = () => {
    setLoadFailed(false);
    setPreviewAttempt((attempt) => attempt + 1);
  };

  return (
    <View style={styles.sheet}>
      <View style={styles.header}>
        <View style={styles.fileInfo}>
          <View style={styles.iconTile}>
            <MaterialIcons
              name="picture-as-pdf"
              size={theme.size.icon.md}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.fileText}>
            <ThemedText variant="headline" numberOfLines={1}>
              {document.title}
            </ThemedText>
            <ThemedText variant="monoMd" tone="tertiary">
              {document.meta ?? "PDF document"}
            </ThemedText>
          </View>
        </View>
        <ThemedButton
          variant="icon"
          haptic="selection"
          icon={<MaterialIcons name="close" size={theme.size.icon.md} />}
          onPress={onCancel}
          accessibilityLabel="Close preview"
        />
      </View>

      <View style={styles.viewer}>
        {document.uri && !loadFailed ? (
          <Pdf
            key={`${document.uri}-${previewAttempt}`}
            source={{ uri: document.uri, cache: true }}
            trustAllCerts={Platform.OS !== "web"}
            style={styles.pdf}
            onError={() => setLoadFailed(true)}
            onLoadComplete={() => setLoadFailed(false)}
          />
        ) : (
          <View style={styles.errorState} role="status">
            <View style={styles.errorIcon}>
              <MaterialIcons
                name="description"
                size={theme.size.icon.lg}
                color={theme.colors.primary}
              />
            </View>
            <ThemedText variant="titleMd">
              Preview couldn&apos;t load
            </ThemedText>
            <ThemedText
              variant="bodySm"
              tone="tertiary"
              style={styles.errorHint}
            >
              You can still use this PDF—we can read and summarize it for you
              anyway
            </ThemedText>
            <ThemedButton
              variant="secondary"
              title="Retry preview"
              textVariant="labelMd"
              textTone="brand"
              haptic="selection"
              icon={
                <MaterialIcons name="refresh" size={theme.size.icon.inline} />
              }
              onPress={retryPreview}
              style={styles.retryButton}
            />
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <ThemedButton
          variant="ghost"
          title="Cancel"
          haptic="selection"
          onPress={onCancel}
        />
        <ThemedButton
          variant="with-icon"
          title="Use this PDF"
          icon={
            <MaterialIcons
              name="check"
              size={theme.size.icon.md}
              color={theme.colors.onPrimary}
            />
          }
          haptic="impact"
          onPress={onUse}
          style={styles.useButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  sheet: {
    flex: 1,
    height: "100%",
    gap: theme.space.md,
    paddingHorizontal: theme.space.page,
    paddingBottom: theme.space.xl,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    flexShrink: 0,
    justifyContent: "space-between",
    paddingBottom: theme.space.sm,
    paddingTop: theme.space.sm,
  },
  fileInfo: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    gap: theme.space.sm,
    minWidth: 0,
  },
  iconTile: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radius.sm,
    height: theme.size.cardIcon,
    justifyContent: "center",
    width: theme.size.cardIcon,
  },
  fileText: {
    flex: 1,
    gap: theme.space.xxs,
  },
  viewer: {
    backgroundColor: theme.colors.surfaceContainer,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.radius.lg,
    borderWidth: theme.border.hairline,
    flex: 1,
    overflow: "hidden",
  },
  pdf: {
    flex: 1,
  },
  errorState: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: theme.space.xl,
  },
  errorIcon: {
    alignItems: "center",
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: theme.radius.full,
    height: theme.size.control.md,
    justifyContent: "center",
    marginBottom: theme.space.sm,
    width: theme.size.control.md,
  },
  errorHint: {
    marginTop: theme.space.xs,
    maxWidth: 240,
    textAlign: "center",
  },
  retryButton: {
    marginTop: theme.space.md,
    minHeight: 0,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.xxs,
  },
  actions: {
    flexDirection: "row",
    flexShrink: 0,
    gap: theme.space.sm,
  },
  useButton: {
    flex: 1,
  },
}));

export default PdfPreview;
