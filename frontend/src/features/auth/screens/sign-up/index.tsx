import { ThemedScreen, ThemedText, ThemedTextInput, ThemedButton } from "@/src/components/ui";
import { supabase } from "@/supabase/client";
import { AuthError } from "@supabase/supabase-js";
import { MutationStatus } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { StyleSheet } from "react-native-unistyles";
import Verification from "./Verification";

function SignUpScreen() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<AuthError>()
  const [status, setStatus] = useState<MutationStatus>("idle")
  const [verifying, setVerifying] = useState(false)

  const handlePress = useCallback(async () => {
    setStatus("pending")
    setError(undefined)
    const { error } = await supabase.auth.signUp({
      email,
      password
    })
    if (error) {
      setError(error)
      setStatus("error")
      return
    }
    setVerifying(true)
  }, [email, password])

  if (verifying) {
    return <Verification email={email} />
  }

  return (
    <ThemedScreen style={styles.screen}>
      <ThemedText variant="title2" style={styles.title}>
        Create your account
      </ThemedText>
      <ThemedText variant="subhead" tone="secondary" style={styles.subtitle}>
        We&apos;ll email you a code to verify it&apos;s you.
      </ThemedText>
      <ThemedTextInput
        placeholder={"example@email.com"}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        textContentType="emailAddress"
      />
      <ThemedTextInput
        placeholder={"Password"}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        textContentType="newPassword"
      />
      {error && (
        <ThemedText variant="subhead" tone="danger">
          {error.message}
        </ThemedText>
      )}
      <ThemedButton
        title="Continue"
        loading={status === "pending"}
        onPress={handlePress}
        disabled={!email || !password}
        style={styles.button}
      />
    </ThemedScreen>
  )
}

const styles = StyleSheet.create(theme => ({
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

export default SignUpScreen
