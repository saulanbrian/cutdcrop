import { ThemedButton } from "@/src/components/ui";
import { MutationStatus } from "@tanstack/react-query";

type CreateButtonProps = {
  disabled: boolean;
  status: MutationStatus;
  onSubmit: () => void;
};

function CreateButton({
  disabled,
  status,
  onSubmit,
}: CreateButtonProps) {
  return (
    <ThemedButton
      title="Create summary"
      loading={status === "pending"}
      onPress={onSubmit}
      disabled={disabled || status === "pending"}
    />
  );
}

export default CreateButton;
