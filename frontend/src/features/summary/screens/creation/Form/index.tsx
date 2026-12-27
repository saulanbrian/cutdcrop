import { FormSection } from "@/src/components/ui";
import { CreationDocument } from "../hooks/use-summary-creation-form";
import { MutationStatus } from "@tanstack/react-query";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import DescriptionInput from "./DescriptionInput";
import DocumentInput from "./DocumentInput";
import TitleInput from "./TitleInput";

type FormProps = {
  title: string;
  description: string;
  document: CreationDocument | null;
  onTrySample: () => void;
  sampleStatus: MutationStatus;
  onPreviewDocument: (document: CreationDocument) => void;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  onDocumentChange: (document: CreationDocument | null) => void;
};

function Form({
  title,
  description,
  document,
  onTrySample,
  sampleStatus,
  onPreviewDocument,
  onTitleChange,
  onDescriptionChange,
  onDocumentChange,
}: FormProps) {
  return (
    <View style={styles.container}>
      <FormSection label="Source PDF">
        <View style={styles.source}>
          <DocumentInput
            document={document}
            onChange={onDocumentChange}
            onTrySample={onTrySample}
            sampleStatus={sampleStatus}
            onPreview={onPreviewDocument}
          />
        </View>
      </FormSection>

      <View style={styles.details}>
        <View style={styles.field}>
          <TitleInput value={title} onChange={onTitleChange} />
        </View>
        <View style={styles.field}>
          <DescriptionInput
            value={description}
            onChange={onDescriptionChange}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.md,
  },
  details: {
    gap: theme.space.lg,
  },
  field: {
    width: "100%",
  },
  source: {
    gap: theme.space.sm,
  },
}));

export default Form;
