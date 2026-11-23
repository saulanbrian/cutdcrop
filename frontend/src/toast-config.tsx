import { BaseToast, BaseToastProps, ToastConfig } from "react-native-toast-message";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type ToastTone = "neutral" | "success" | "error" | "warning"

export const toastConfig: ToastConfig = {
  neutral: (props) => <CustomToast tone="neutral" {...props} />,
  success: (props) => <CustomToast tone="success" {...props} />,
  error: (props) => <CustomToast tone="error" {...props} />,
  warning: (props) => <CustomToast tone="warning" {...props} />
}

const CustomToast = ({ tone, ...props }: BaseToastProps & { tone: ToastTone }) => {

  const { theme } = useUnistyles()
  const { colors } = theme

  const accent: Record<ToastTone, string> = {
    neutral: colors.brand,
    success: colors.success,
    error: colors.danger,
    warning: colors.warning,
  }

  return (
    <BaseToast
      {...props}
      style={[
        styles.toast,
        {
          backgroundColor: colors.raised,
          borderLeftColor: accent[tone],
          boxShadow: theme.elevation.raised,
        },
      ]}
      text1Style={[theme.type.subhead, styles.text, { color: colors.textPrimary }]}
      text2Style={[theme.type.caption, { color: colors.textSecondary }]}
    />
  )
}

const styles = StyleSheet.create(theme => ({
  toast: {
    borderRadius: theme.radius.md,
    minHeight: theme.size.control.md,
  },
  text: {
    fontWeight: "600",
  },
}))
