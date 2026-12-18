import { useAuth } from "@/src/api/hooks/auth/use-auth";
import {
  ActionButton,
  AnimatedThemedView,
  PressableScale,
  ThemedText,
  ThemedTextInput,
} from "@/src/components/ui";
import GoogleButton from "./GoogleButton";
import { AuthStackNavigationProp } from "@/src/navigation/auth/types";
import { supabase } from "@/supabase/client";
import { useNavigation } from "@react-navigation/native";
import { AuthError } from "@supabase/supabase-js";
import { MutationStatus } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { View } from "react-native";
import { useAnimatedKeyboard, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

function SignInForm() {

  const { theme } = useUnistyles()
  const { saveUserId } = useAuth()
  const keyboard = useAnimatedKeyboard()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<MutationStatus>('idle')
  const [authError, setAuthError] = useState<AuthError>()

  const hanldeSignIn = useCallback(async () => {
    setAuthError(undefined)
    setStatus('pending')
    const { data, error } = await supabase
      .auth
      .signInWithPassword({
        email,
        password
      })
    if (error) {
      setAuthError(error)
      setStatus("error")
      return
    }
    await saveUserId(data.user.id)
    setStatus('success')
    return
  }, [email, password, saveUserId])

  const rStyles = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withSpring(
          keyboard.height.value
            ? -keyboard.height.value - 16
            : -16,
          { damping: 400 }
        )
      }
    ]
  }))

  return (
    <AnimatedThemedView
      level="raised"
      style={[styles.actionsContainer, rStyles]}
    >
      <ThemedText variant="title2" style={styles.titleText}>
        Sign in to your account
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
        textContentType="password"
      />
      <ActionButton
        title={"Sign in"}
        status={status}
        onPress={hanldeSignIn}
        pendingText={"Signing in..."}
        disabled={!email || !password}
        style={styles.submitButton}
      />
      <SignupAnchor />
      {authError && (
        <ThemedText variant="subhead" tone="danger" style={styles.error}>
          {authError.message}
        </ThemedText>
      )}
      <MethodSeparator color={theme.colors.outlineVariant} />
      <GoogleButton />
    </AnimatedThemedView>
  )
}

const MethodSeparator = ({ color }: { color: string }) => {

  return (
    <View style={styles.separator}>
      <View style={[styles.separatorLine, { backgroundColor: color }]} />
      <ThemedText variant="caption" tone="tertiary" style={styles.separatorText}>
        or
      </ThemedText>
      <View style={[styles.separatorLine, { backgroundColor: color }]} />
    </View>
  )
}

const SignupAnchor = () => {

  const navigation = useNavigation<AuthStackNavigationProp>()

  const handlePress = useCallback(() => {
    navigation.navigate("SignUp")
  }, [navigation])

  return (
    <PressableScale
      accessibilityRole="button"
      feedback="button"
      haptic="none"
      onPress={handlePress}
      style={styles.anchorButton}
    >
      <ThemedText variant="subhead" tone="brand">
        Don&apos;t have an account? Sign up
      </ThemedText>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  anchorButton: {
    minHeight: theme.size.hit,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    marginTop: theme.space.xs,
  },
  separator: {
    marginVertical: theme.space.md,
    alignItems: "center",
    flexDirection: "row",
    gap: theme.space.sm,
  },
  separatorLine: {
    flex: 1,
    height: theme.border.hairline,
  },
  separatorText: {
    marginHorizontal: theme.space.xs
  },
  actionsContainer: {
    borderTopRightRadius: theme.radius.xl,
    borderTopLeftRadius: theme.radius.xl,
    borderTopWidth: theme.border.hairline,
    borderColor: theme.colors.outlineVariant,
    marginTop: "auto",
    padding: theme.space.xl,
    paddingBottom: theme.space.xxl,
    gap: theme.space.sm,
    zIndex: 999,
    boxShadow: theme.elevation.overlay,
  },
  submitButton: {
    marginTop: theme.space.xs,
  },
  titleText: {
    marginBottom: theme.space.md,
    alignSelf: "center"
  }
}))

export default SignInForm
