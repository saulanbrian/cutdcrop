import { MaterialIcons } from "@expo/vector-icons";
import { useUnistyles } from "react-native-unistyles";
import { ThemedButton } from "@/src/components/ui";

type IconActionButtonProps = {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  onPress: () => void;
  tone?: "primary" | "danger";
  /** Failed summary cards are already tinted, so Stitch omits their inner border. */
  border?: "default" | "none";
  disabled?: boolean;
};

/** Square 40dp action button: Stitch `button-icon` / `button-destructive-icon`. */
function IconActionButton({
  icon,
  label,
  onPress,
  tone = "primary",
  border = "default",
  disabled,
}: IconActionButtonProps) {
  const { theme } = useUnistyles();

  return (
    <ThemedButton
      accessibilityLabel={label}
      variant={tone === "danger" ? "destructive-icon" : "icon"}
      disabled={disabled}
      onPress={onPress}
      style={[
        border === "none" && { borderWidth: 0 },
        {
          backgroundColor: theme.colors.surfaceContainerLowest,
          borderColor: theme.colors.outlineVariant,
          borderRadius: theme.radius.md,
        },
      ]}
      icon={
        <MaterialIcons
          name={icon}
          size={theme.size.icon.inline}
          color={tone === "danger" ? theme.colors.error : theme.colors.primary}
        />
      }
    />
  );
}

export default IconActionButton;
