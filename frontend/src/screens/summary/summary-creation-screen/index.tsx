import { ThemedScreen, ThemedText } from "@/src/components/ui";
import { ScrollView, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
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

  return (
    <ThemedScreen style={styles.screen}>
      <ScrollView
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
          onSubmit={handleSubmit}
          status={status}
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
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    paddingHorizontal: 0,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xxxl,
    gap: theme.space.lg,
  },
  notes: {
    gap: theme.space.xs,
  },
}));

export default SummaryCreationScreen;
