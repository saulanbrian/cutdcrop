import { AnimatedActionButton } from "@/src/components/ui";
import { MutationStatus } from "@tanstack/react-query";
import { StyleSheet } from "react-native-unistyles";
import { CreationDocument } from "@/src/screens/summary/summary-creation-screen/hooks/use-summary-creation-form";

type SubmitButtonProps = {
  title: string;
  document: CreationDocument | null;
  status: MutationStatus;
  onSubmit: () => void;
}

function SubmitButton({
  title,
  document,
  status,
  onSubmit
}: SubmitButtonProps) {

  return (
    <AnimatedActionButton
      status={status}
      title={"Create summary"}
      onPress={onSubmit}
      disabled={!document || !title.trim() || status === "pending"}
      style={styles.submitButton}
    />
  );
}

const styles = StyleSheet.create(theme => ({
  submitButton: {
    marginTop: theme.space.sm,
  },
}));

export default SubmitButton
