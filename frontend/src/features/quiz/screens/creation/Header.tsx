import { PressableSurface, ThemedText } from "@/src/components/ui";
import { MaterialIcons } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type HeaderProps = {
  onClose: () => void;
};

function Header({ onClose }: HeaderProps) {
  const { theme } = useUnistyles();

  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <ThemedText variant="headlineMd">Generate AI quiz</ThemedText>
        <ThemedText variant="bodySm" tone="secondary">
          Pick a ready summary to turn into a quiz.
        </ThemedText>
      </View>
      <PressableSurface
        accessibilityLabel="Close"
        accessibilityRole="button"
        haptic="none"
        overlayColor={theme.colors.surfaceContainerHigh}
        overlayRadius={theme.radius.full}
        onPress={onClose}
        style={styles.closeButton}
      >
        <MaterialIcons
          color={theme.colors.onSurfaceVariant}
          name="close"
          size={theme.size.icon.md}
        />
      </PressableSurface>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.md,
    paddingVertical: theme.space.md,
  },
  headerCopy: {
    flex: 1,
    gap: theme.space.xs,
  },
  closeButton: {
    width: theme.size.control.sm,
    height: theme.size.control.sm,
    borderRadius: theme.radius.full,
    borderWidth: 0,
    backgroundColor: theme.colors.surfaceContainerLow,
    alignItems: "center",
    justifyContent: "center",
  },
}));

export default Header;
