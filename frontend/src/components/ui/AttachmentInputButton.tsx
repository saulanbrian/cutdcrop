import { FontAwesome } from "@expo/vector-icons";
import { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import ThemedText from "./ThemedText";
import PressableScale from "./PressableScale";

type AttachmentInputButtonProps = {
  selectedFileName?: string
  placeholder?: string
  onPress?: () => void
  style?: StyleProp<ViewStyle>
}

function AttachmentInputButton({
  selectedFileName,
  onPress,
  style,
  placeholder,
}: AttachmentInputButtonProps) {

  const { theme } = useUnistyles()
  const { colors } = theme

  return (
    <PressableScale
      accessibilityRole="button"
      haptic="impact"
      onPress={onPress}
      style={[styles.container, style]}
    >
      <FontAwesome
        name={"file-text"}
        size={theme.size.icon.sm}
        color={selectedFileName ? colors.textPrimary : colors.textTertiary}
      />
      <ThemedText
        variant="subhead"
        tone={selectedFileName ? "primary" : "tertiary"}
        numberOfLines={1}
        style={styles.label}
      >
        {selectedFileName
          ? selectedFileName
          : placeholder ?? "No file selected"
        }
      </ThemedText>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    flexDirection: "row",
    paddingVertical: theme.space.sm,
    paddingHorizontal: theme.space.lg,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.space.sm,
  },
  label: {
    flexShrink: 1,
  },
}))

export default AttachmentInputButton
