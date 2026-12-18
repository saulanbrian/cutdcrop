import { FormSection } from "@/src/components/ui";
import {
  CreationCover,
  CreationDocument,
} from "@/src/screens/summary/summary-creation-screen/hooks/use-summary-creation-form";
import { ReactNode } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import CoverInput from "./CoverInput";
import DescriptionInput from "./DescriptionInput";
import DocumentInput from "./DocumentInput";
import TitleInput from "./TitleInput";

type SummaryCreationFormProps = {
  title: string;
  description: string;
  cover: CreationCover | null;
  document: CreationDocument | null;
  /** Quiet action under the PDF picker, owned by the screen. */
  pdfFooter?: ReactNode;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  onCoverChange: (cover: CreationCover | null) => void;
  onDocumentChange: (document: CreationDocument | null) => void;
};

function SummaryCreationForm({
  title,
  description,
  cover,
  document,
  pdfFooter,
  onTitleChange,
  onDescriptionChange,
  onCoverChange,
  onDocumentChange,
}: SummaryCreationFormProps) {
  return (
    <View style={styles.container}>
      <View style={styles.details}>
        <CoverInput cover={cover} onChange={onCoverChange} />
        <View style={styles.fields}>
          <TitleInput value={title} onChange={onTitleChange} />
          <View style={styles.rule} />
          <DescriptionInput
            value={description}
            onChange={onDescriptionChange}
          />
        </View>
      </View>
      <FormSection label="Source PDF">
        <View style={styles.source}>
          <DocumentInput document={document} onChange={onDocumentChange} />
          {pdfFooter}
        </View>
      </FormSection>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.md,
  },
  details: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: theme.space.lg,
  },
  fields: {
    flex: 1,
    gap: theme.space.sm,
  },
  source: {
    gap: theme.space.sm,
  },
  rule: {
    backgroundColor: theme.colors.outlineVariant,
    height: theme.border.hairline,
  },
}));

export default SummaryCreationForm;
