import {
  GoogleSignin,
  isSuccessResponse,
} from '@react-native-google-signin/google-signin'
import { supabase } from '@/supabase/client'
import { useAuth } from '@/src/api/hooks/auth/use-auth'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import { StyleProp, ViewStyle } from 'react-native'
import { useCallback } from 'react'
import { PressableScale, ThemedText } from '@/src/components/ui'
import { AntDesign } from '@expo/vector-icons'
import Toast from 'react-native-toast-message'

GoogleSignin.configure({
  webClientId: "643870734379-vf6av7j0hlf3g8vpsshes8vtsg2jad1h.apps.googleusercontent.com",
  offlineAccess: true,
  forceCodeForRefreshToken: true
})

type GoogleButtonProps = {
  style?: StyleProp<ViewStyle>
}

function GoogleButton({ style }: GoogleButtonProps) {

  const { theme } = useUnistyles()
  const { saveUserId } = useAuth()

  const signIn = useCallback(async () => {
    try {
      await GoogleSignin.hasPlayServices()
      const response = await GoogleSignin.signIn()
      if (isSuccessResponse(response)) {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: response.data.idToken!,
        })
        if (!error) {
          await saveUserId(data.user.id)
        }
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Couldn't sign in with Google",
        text2: error instanceof Error ? error.message : String(error)
      })
    }
  }, [saveUserId])

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel="Continue with Google"
      feedback="button"
      haptic="impact"
      onPress={signIn}
      style={[styles.button, style]}
    >
      <AntDesign
        name={"google"}
        color={theme.colors.onSurface}
        size={theme.size.icon.md}
      />
      <ThemedText variant="headline">
        Continue with Google
      </ThemedText>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  button: {
    flexDirection: "row",
    minHeight: theme.size.control.md,
    paddingHorizontal: theme.space.lg,
    gap: theme.space.sm,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.surfaceContainerLow,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outline,
    borderRadius: theme.radius.md,
  },
}))

export default GoogleButton
