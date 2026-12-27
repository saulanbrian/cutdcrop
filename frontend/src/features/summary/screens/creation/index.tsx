import {
  FormFooter,
  SheetBackdrop,
  ThemedScreen,
} from "@/src/components/ui";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import CreateButton from "./CreateButton";
import Form from "./Form";
import {
  CreationDocument,
  useSummaryCreationForm,
} from "./hooks/use-summary-creation-form";
import { useSubmitSummary } from "./hooks/use-submit-summary";
import { useTrySample } from "./hooks/use-try-sample";
import { useSummaryCreated } from "./hooks/use-summary-created";
import {
  BottomSheetModal,
  BottomSheetView,
  type BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useRef, useState } from "react";
import PdfPreview from "./PdfPreview";

function SummaryCreationScreen() {
  const {
    title,
    description,
    document,
    setTitle,
    setDescription,
    setDocument,
  } = useSummaryCreationForm();
  const [pendingDocument, setPendingDocument] = useState<CreationDocument | null>(null);
  const previewRef = useRef<BottomSheetModal>(null);

  const handleSummaryCreated = useSummaryCreated();

  const { status: submitStatus, handleSubmit } = useSubmitSummary({
    title,
    description,
    document,
    onSummaryCreated: handleSummaryCreated,
  });

  const { status: tryStatus, trySample } = useTrySample({
    onSampleSelected: setPendingDocument,
  });

  const { bottom } = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const hasTitle = title.trim() !== "";
  const canSubmit = hasTitle && !!document;

  useEffect(() => {
    if (pendingDocument) previewRef.current?.present();
  }, [pendingDocument]);

  const handleCancelPreview = useCallback(() => {
    previewRef.current?.dismiss();
  }, []);

  const handleUsePreview = () => {
    if (!pendingDocument) return;

    setDocument(pendingDocument);
    if (title.trim() === "") {
      setTitle(pendingDocument.title.replace(/\.pdf$/i, ""));
    }
    previewRef.current?.dismiss();
    setPendingDocument(null);
  };

  const renderPreviewBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <SheetBackdrop
        animatedIndex={props.animatedIndex}
        onDismiss={handleCancelPreview}
      />
    ),
    [handleCancelPreview],
  );

  const footerHint = !document && !hasTitle
    ? "Add a PDF and title to continue."
    : !document
      ? "Add a PDF to continue."
      : !hasTitle
        ? "Add a title to continue."
        : "Ready to summarize.";

  return (
    <ThemedScreen padded={false}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Form
          title={title}
          description={description}
          document={document}
          onTitleChange={setTitle}
          onDescriptionChange={setDescription}
          onDocumentChange={setDocument}
          onTrySample={trySample}
          sampleStatus={tryStatus}
          onPreviewDocument={setPendingDocument}
        />
      </ScrollView>
      <FormFooter
        hint={footerHint}
        style={{ paddingBottom: bottom + theme.space.md }}
      >
        <CreateButton
          disabled={!canSubmit}
          status={submitStatus}
          onSubmit={handleSubmit}
        />
      </FormFooter>
      <BottomSheetModal
        ref={previewRef}
        snapPoints={["88%"]}
        enableDynamicSizing={false}
        enablePanDownToClose
        enableContentPanningGesture={false}
        backdropComponent={renderPreviewBackdrop}
        backgroundStyle={styles.previewBackground}
        handleIndicatorStyle={styles.previewHandleIndicator}
        handleStyle={styles.previewHandle}
        onDismiss={() => setPendingDocument(null)}
      >
        <BottomSheetView style={styles.previewContent}>
          {pendingDocument ? (
            <PdfPreview
              document={pendingDocument}
              onCancel={handleCancelPreview}
              onUse={handleUsePreview}
            />
          ) : null}
        </BottomSheetView>
      </BottomSheetModal>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xl,
  },
  scroll: {
    flex: 1,
  },
  previewBackground: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
  },
  previewHandle: {
    paddingTop: theme.space.xs,
  },
  previewHandleIndicator: {
    backgroundColor: theme.colors.outlineVariant,
    width: theme.size.control.sm,
  },
  previewContent: {
    flex: 1,
    height: "100%",
  },
}));

export default SummaryCreationScreen;
