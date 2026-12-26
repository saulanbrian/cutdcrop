import { ThemedButton } from "@/src/components/ui";
import { MaterialIcons } from "@expo/vector-icons";
import { MutationStatus } from "@tanstack/react-query";
import { useUnistyles } from "react-native-unistyles";

type GenerateButtonProps = {
  disabled: boolean;
  status: MutationStatus;
  onSubmit: () => void;
};

function GenerateButton({
  disabled,
  status,
  onSubmit,
}: GenerateButtonProps) {
  const { theme } = useUnistyles();

  return (
    <ThemedButton
      variant="with-icon"
      icon={
        <MaterialIcons
          color={theme.colors.onPrimary}
          name="auto-awesome"
          size={theme.size.icon.md}
          includeFontPadding={false}
          style={{ lineHeight: theme.size.icon.md, textAlignVertical: "center" }}
        />
      }
      title="Generate Quiz"
      onPress={onSubmit}
      loading={status === "pending"}
      disabled={disabled}
    />
  );
}

export default GenerateButton;
