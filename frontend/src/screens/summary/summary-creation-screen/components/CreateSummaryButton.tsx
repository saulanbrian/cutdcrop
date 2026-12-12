import { AnimatedActionButton } from "@/src/components/ui";
import { MutationStatus } from "@tanstack/react-query";

type CreateSummaryButtonProps = {
  disabled: boolean;
  status: MutationStatus;
  onSubmit: () => void;
};

function CreateSummaryButton({
  disabled,
  status,
  onSubmit,
}: CreateSummaryButtonProps) {
  return (
    <AnimatedActionButton
      status={status}
      title={"Create summary"}
      onPress={onSubmit}
      disabled={disabled || status === "pending"}
    />
  );
}

export default CreateSummaryButton;
