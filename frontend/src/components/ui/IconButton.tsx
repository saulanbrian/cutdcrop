import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { useUnistyles } from "react-native-unistyles";
import PressableScale from "./PressableScale";

export type IconButtonProps = {
  children: ReactNode
  label: string
  onPress?: () => void
  variant?: "plain" | "surface"
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

function IconButton({
  children,
  label,
  onPress,
  variant = "plain",
  disabled,
  style,
}: IconButtonProps) {

  const { theme } = useUnistyles()
  const { colors, radius, size } = theme

  return (
    <PressableScale
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      feedback="icon"
      onPress={onPress}
      style={[
        {
          width: size.hit,
          height: size.hit,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: radius.full,
          backgroundColor:
            variant === "surface" ? colors.surfaceContainerLow : "transparent",
          opacity: disabled ? 0.4 : 1,
        },
        style,
      ]}
    >
      {children}
    </PressableScale>
  )
}

export default IconButton
