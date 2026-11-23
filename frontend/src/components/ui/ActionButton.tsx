import { MutationStatus } from "@tanstack/react-query";
import ThemedButton, { ThemedButtonProps } from "./ThemedButton";
import { ActivityIndicator, StyleProp, TextStyle, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import ThemedText from "./ThemedText";
import Animated from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

export type ActionButtonProps = ThemedButtonProps & {
  status: MutationStatus;
  pendingText?: string;
  successText?: string;
  textStyle?: StyleProp<TextStyle>;
}

function ActionButton({
  status,
  title,
  pendingText,
  successText,
  textStyle,
  variant = "primary",
  ...props
}: ActionButtonProps) {

  const { theme } = useUnistyles()
  const labelColor = {
    primary: theme.colors.onAccent,
    secondary: theme.colors.textPrimary,
    quiet: theme.colors.brand,
    danger: theme.colors.danger,
  }[variant]

  return (
    <ThemedButton
      {...props}
      variant={variant}
      disabled={props.disabled || status === "pending"}
    >
      <View style={styles.labelRow}>
        {status === "pending" && (
          <>
            <ActivityIndicator color={labelColor} />
            <ThemedText variant="headline" style={[{ color: labelColor }, textStyle]}>
              {pendingText ?? "Working…"}
            </ThemedText>
          </>
        )}
        {status === "success" && (
          <>
            <FontAwesome name={"check"} size={theme.size.icon.sm} color={labelColor} />
            <ThemedText variant="headline" style={[{ color: labelColor }, textStyle]}>
              {successText ?? "Done"}
            </ThemedText>
          </>
        )}
        {status === "idle" || status === "error" ? (
          <ThemedText variant="headline" style={[{ color: labelColor }, textStyle]}>
            {title}
          </ThemedText>
        ) : null}
      </View>
    </ThemedButton>
  )
}

export const AnimatedActionButton = Animated.createAnimatedComponent(ActionButton)

const styles = StyleSheet.create({
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
})

export default ActionButton
