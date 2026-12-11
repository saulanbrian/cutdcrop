import { ThemedScreen, ThemedText } from "@/src/components/ui";
import { useHeaderHeight } from "@react-navigation/elements";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import CreateSummaryButton from "./components/CreateSummaryButton";
import SamplePdfModal from "./components/SamplePdfModal";
import SummaryCreationForm from "./components/SummaryCreationForm";
import { useSummaryCreationForm } from "./hooks/use-summary-creation-form";
import { useSubmitSummary } from "./hooks/use-submit-summary";

const SummaryRequirements = [
  "The title of the summary must be unique to all your summaries",
  "Your PDF file must not exceed 5 MB",
];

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

  const { status, handleSubmit } = useSubmitSummary({
    title,
    description,
    cover,
    document,
  });

  const headerHeight = useHeaderHeight();
  const { bottom } = useSafeAreaInsets();
  const { theme } = useUnistyles();

  return (
    <ThemedScreen style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.body}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={headerHeight}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <SummaryCreationForm
            title={title}
            description={description}
            cover={cover}
            document={document}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onCoverChange={setCover}
            onDocumentChange={setDocument}
          />
          <View style={styles.notes}>
            <ThemedText variant="overline" tone="secondary">
              Requirements
            </ThemedText>
            {SummaryRequirements.map((r, i) => (
              <ThemedText key={i.toString()} variant="caption" tone="secondary">
                {`${i + 1}. ${r}`}
              </ThemedText>
            ))}
          </View>
          <SamplePdfModal />
        </ScrollView>
        <View
          style={[styles.footer, { paddingBottom: bottom + theme.space.md }]}
        >
          <CreateSummaryButton
            title={title}
            document={document}
            status={status}
            onSubmit={handleSubmit}
          />
        </View>
      </KeyboardAvoidingView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    paddingHorizontal: 0,
  },
  body: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xl,
    gap: theme.space.lg,
  },
  notes: {
    gap: theme.space.xs,
  },
  footer: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    borderTopWidth: theme.border.hairline,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.canvas,
  },
}));

export default SummaryCreationScreen;
