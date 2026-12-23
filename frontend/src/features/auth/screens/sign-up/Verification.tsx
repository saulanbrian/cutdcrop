import { useAuth } from "@/src/api/hooks/auth/use-auth";
import { ThemedScreen, ThemedText, ThemedButton } from "@/src/components/ui";
import VerificationCodeInput from "./VerificationCodeInput";
import { supabase } from "@/supabase/client";
import { AuthError } from "@supabase/supabase-js";
import { MutationStatus } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { StyleSheet } from "react-native-unistyles";

function Verification({ email }: { email: string }) {

  const [verification, setVerification] = useState('')
  const [status, setStatus] = useState<MutationStatus>('idle')
  const [error, setError] = useState<AuthError>()
  const { saveUserId } = useAuth()

  const handlePress = useCallback(async () => {
    setStatus("pending")
    setError(undefined)
    const { data, error } = await supabase.auth.verifyOtp({
      type: "email",
      email,
      token: verification
    })
    if (error || !data.session || !data.user) {
      setError(error || new AuthError("session error"))
      setStatus("error")
      return
    }
    await saveUserId(data.user.id)
    await supabase.auth.setSession(data.session)
  }, [verification, email, saveUserId])

  return (
    <ThemedScreen style={styles.screen}>
      <ThemedText variant="title2" style={styles.title}>
        Enter verification code
      </ThemedText>
      <ThemedText variant="subhead" tone="secondary" style={styles.subtitle}>
        We sent an 8-digit code to {email}.
      </ThemedText>
      <VerificationCodeInput onChangeCode={setVerification} />
      {error && (
        <ThemedText variant="subhead" tone="danger">
          {error.message}
        </ThemedText>
      )}
      <ThemedButton
        title={status === "pending" ? "Verifying..." : "Verify"}
        loading={status === "pending"}
        onPress={handlePress}
        disabled={verification.split('').length < 8}
        style={styles.button}
      />
      <ThemedText variant="caption" tone="tertiary" style={styles.note}>
        Not receiving a code can sometimes mean the email is already in use.
      </ThemedText>
    </ThemedScreen>
  )
}

const styles = StyleSheet.create(theme => ({
  note: {
    marginTop: theme.space.sm,
  },
  screen: {
    paddingVertical: theme.space.xl,
    gap: theme.space.sm
  },
  title: {
    marginTop: theme.space.lg,
  },
  subtitle: {
    marginBottom: theme.space.lg,
  },
  button: {
    marginTop: theme.space.md,
  }
}))

export default Verification
