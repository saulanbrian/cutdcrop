import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import PressableScale from "./PressableScale";

export type FloatingActionButtonProps = {
  /** Accessible name — the button renders icon-only. */
  label: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
};

function FloatingActionButton({
  label,
  onPress,
  icon = "add",
}: FloatingActionButtonProps) {
  const { theme } = useUnistyles();

  return (
    <PressableScale
      accessibilityLabel={label}
      accessibilityRole="button"
      feedback="icon"
      haptic="impact"
      onPress={onPress}
      clip={false}
      overlayRadius={theme.radius.full}
      style={styles.button}
    >
      <Ionicons
        name={icon}
        size={theme.size.icon.lg}
        color={theme.colors.onPrimary}
      />
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    width: theme.size.action,
    height: theme.size.action,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: theme.elevation.raised,
  },
}));

export default FloatingActionButton;
