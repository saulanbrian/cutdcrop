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
      haptic="impact"
      onPress={onPress}
      clip={false}
      overlayRadius={theme.radius.full}
      style={styles.button}
    >
      <Ionicons
        name={icon}
        size={theme.size.icon.xl}
        color={theme.colors.onBrand}
      />
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    position: "absolute",
    bottom: theme.space.xl,
    right: theme.space.lg,
    width: theme.size.control.lg,
    height: theme.size.control.lg,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.brand,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: theme.elevation.raised,
  },
}));

export default FloatingActionButton;
