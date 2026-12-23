import { ThemedButton, ThemedText } from "@/src/components/ui";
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
        <ThemedText variant="headline">Generate AI quiz</ThemedText>
        <ThemedText variant="caption" tone="secondary">
          Pick a ready summary to turn into a quiz.
        </ThemedText>
      </View>
      <ThemedButton
        accessibilityLabel="Close"
        variant="icon"
        haptic="none"
        overlayColor={theme.colors.surfaceContainerLow}
        onPress={onClose}
        style={styles.closeButton}
        icon={
          <MaterialIcons
            color={theme.colors.onSurfaceVariant}
            name="close"
            size={theme.size.icon.md}
          />
        }
      />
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
    backgroundColor: theme.colors.surfaceContainerLow,
    alignItems: "center",
    justifyContent: "center",
  },
}));

export default Header;
