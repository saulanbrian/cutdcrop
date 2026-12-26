import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import PressableSurface from "./PressableSurface";

export type FloatingActionButtonProps = {
  /** Accessible name — the button renders icon-only. */
  label: string;
  onPress: () => void;
  icon?: keyof typeof MaterialIcons.glyphMap;
};

/** Round primary create action; keeps its icon centered without font-padding clipping. */
function FloatingActionButton({
  label,
  onPress,
  icon = "add",
}: FloatingActionButtonProps) {
  const { theme } = useUnistyles();

  return (
    <PressableSurface
      accessibilityLabel={label}
      accessibilityRole="button"
      haptic="impact"
      overlayColor={theme.colors.primaryContainer}
      overlayRadius={theme.radius.full}
      onPress={onPress}
      style={styles.button}
    >
      <MaterialIcons
        name={icon}
        size={theme.size.icon.lg}
        color={theme.colors.onPrimary}
        includeFontPadding={false}
        style={styles.icon}
      />
    </PressableSurface>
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
  },
  icon: {
    lineHeight: theme.size.icon.lg,
    textAlignVertical: "center",
  },
}));

export default FloatingActionButton;
