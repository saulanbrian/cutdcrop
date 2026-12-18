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
    neutral: colors.primary,
    success: colors.success,
    error: colors.error,
    warning: colors.warning,
  }

  return (
    <BaseToast
      {...props}
      style={[
        styles.toast,
        {
          backgroundColor: colors.surfaceContainerLowest,
          borderLeftColor: accent[tone],
          boxShadow: theme.elevation.raised,
        },
      ]}
      text1Style={[theme.type.labelLg, { color: colors.onSurface }]}
      text2Style={[theme.type.caption, { color: colors.onSurfaceVariant }]}
    />
  )
}

const styles = StyleSheet.create(theme => ({
  toast: {
    borderRadius: theme.radius.md,
    minHeight: theme.size.control.md,
  },
}))
