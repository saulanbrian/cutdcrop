import { forwardRef, useState } from "react";
import { TextInput, TextInputProps } from "react-native";
import { useUnistyles } from "react-native-unistyles";

type ThemedTextInputProps = TextInputProps & {
  error?: boolean
  /** No well: no background, border or side padding. For inline fields. */
  bare?: boolean
}

const ThemedTextInput = forwardRef<TextInput, ThemedTextInputProps>(function ThemedTextInput({
  error,
  bare,
  style,
  onFocus,
  onBlur,
  ...props
}, ref) {

  const { theme } = useUnistyles()
  const { colors, space, radius, border, size } = theme
  const [focused, setFocused] = useState(false)

  return <TextInput
    ref={ref}
    style={[
      {
        minHeight: size.control.md,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        paddingHorizontal: space.lg,
        paddingVertical: space.md,
        borderWidth: border.thin,
        borderColor: error
          ? colors.danger
          : focused
            ? colors.brand
            : colors.border,
        color: colors.textPrimary,
        fontSize: 16,
        lineHeight: 22,
      },
      bare && {
        minHeight: 0,
        backgroundColor: "transparent",
        borderRadius: 0,
        borderWidth: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
      },
      style,
    ]}
    placeholderTextColor={colors.textTertiary}
    cursorColor={colors.brand}
    selectionColor={colors.focusRing}
    onFocus={(event) => {
      setFocused(true)
      onFocus?.(event)
    }}
    onBlur={(event) => {
      setFocused(false)
      onBlur?.(event)
    }}
    {...props}
  />
})

export default ThemedTextInput
