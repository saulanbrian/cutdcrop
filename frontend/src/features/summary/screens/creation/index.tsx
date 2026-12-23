import {
  ThemedButton,
  FormFooter,
  ThemedScreen,
  TransparentModalView,
  TransparentModalViewRef,
} from "@/src/components/ui";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import CreateButton from "./CreateButton";
import SamplePdfPreview from "./SamplePdfPreview";
import Form from "./Form";
import { useSummaryCreationForm } from "./hooks/use-summary-creation-form";
import { useSubmitSummary } from "./hooks/use-submit-summary";
import { useRef } from "react";
import { useTrySample } from "./hooks/use-try-sample";
import { useSummaryCreated } from "./hooks/use-summary-created";

function SummaryCreationScreen() {
  const {
    title,
    description,
    cover,
    document,
    setTitle,
    setDescription,
    setCover,
    setDocument,
  } = useSummaryCreationForm();

  const handleSummaryCreated = useSummaryCreated();

  const { status: submitStatus, handleSubmit } = useSubmitSummary({
    title,
    description,
    cover,
    document,
    onSummaryCreated: handleSummaryCreated,
  });

  const sampleRef = useRef<TransparentModalViewRef>(null);
  const { status: tryStatus, mutate: trySample } = useTrySample({
    onSummaryCreated: handleSummaryCreated,
  });

  const { bottom } = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const hasTitle = title.trim() !== "";
  const canSubmit = hasTitle && !!document;

  const footerHint = !hasTitle
    ? "Add a title to continue."
    : !document
      ? "Add a PDF to continue."
      : undefined;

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
          cover={cover}
          document={document}
          onTitleChange={setTitle}
          onDescriptionChange={setDescription}
          onCoverChange={setCover}
          onDocumentChange={setDocument}
          pdfFooter={
            /* Opens the sample-PDF preview; "Try it now" creates a demo summary for users without their own PDF */
            <ThemedButton
              variant="ghost"
              haptic="none"
              onPress={() => sampleRef.current?.toggle()}
              style={styles.samplePdfModalButton}
              title="Don't have a PDF? Try a sample"
              textVariant="subhead"
              textTone="brand"
            />
          }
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
      <TransparentModalView ref={sampleRef}>
        <SamplePdfPreview onTry={trySample} tryStatus={tryStatus} />
      </TransparentModalView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xl,
  },
  samplePdfModalButton: {
    alignSelf: "flex-start",
    minHeight: theme.size.hit,
    justifyContent: "center",
    borderRadius: theme.radius.sm,
  },
  scroll: {
    flex: 1,
  },
}));

export default SummaryCreationScreen;
