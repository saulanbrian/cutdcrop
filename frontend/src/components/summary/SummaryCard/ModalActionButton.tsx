import { PropsWithChildren } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { PressableScale } from "@/src/components/ui";

export type ModalActionButtonProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean
}>

function ModalActionButton({
  style,
  onPress,
  disabled,
  children,
}: ModalActionButtonProps) {

  return (
    <PressableScale
      accessibilityRole="button"
      disabled={disabled}
      haptic="impact"
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled, style]}
    >
      {children}
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  button: {
    backgroundColor: theme.colors.raised,
    borderRadius: theme.radius.md,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.border,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.space.md,
    paddingHorizontal: theme.space.sm,
    gap: theme.space.xs,
    minWidth: 72,
  },
  disabled: {
    opacity: 0.5,
  },
}))

export default ModalActionButton
