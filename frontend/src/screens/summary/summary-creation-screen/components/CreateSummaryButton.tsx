import { AnimatedActionButton } from "@/src/components/ui";
import { MutationStatus } from "@tanstack/react-query";
import { CreationDocument } from "@/src/screens/summary/summary-creation-screen/hooks/use-summary-creation-form";

type CreateSummaryButtonProps = {
  title: string;
  document: CreationDocument | null;
  status: MutationStatus;
  onSubmit: () => void;
};

function CreateSummaryButton({
  title,
  document,
  status,
  onSubmit,
}: CreateSummaryButtonProps) {
  return (
    <AnimatedActionButton
      status={status}
      title={"Create summary"}
      onPress={onSubmit}
      disabled={!document || !title.trim() || status === "pending"}
    />
  );
}

export default CreateSummaryButton;
