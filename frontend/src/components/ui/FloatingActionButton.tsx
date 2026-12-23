import { MaterialIcons } from "@expo/vector-icons";
import { useUnistyles } from "react-native-unistyles";
import ThemedButton from "./ThemedButton";

export type FloatingActionButtonProps = {
  /** Accessible name — the button renders icon-only. */
  label: string;
  onPress: () => void;
  icon?: keyof typeof MaterialIcons.glyphMap;
};

function FloatingActionButton({
  label,
  onPress,
  icon = "add",
}: FloatingActionButtonProps) {
  const { theme } = useUnistyles();

  return (
    <ThemedButton
      accessibilityLabel={label}
      variant="primary"
      onPress={onPress}
      style={{
        width: theme.size.action,
        height: theme.size.action,
        padding: 0,
        borderRadius: theme.radius.full,
      }}
      icon={
        <MaterialIcons
          name={icon}
          size={theme.size.icon.lg}
          color={theme.colors.onPrimary}
        />
      }
    />
  );
}

export default FloatingActionButton;
