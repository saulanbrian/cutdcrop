import { Stack } from "expo-router";
import { AppHeader } from "@/src/components/navigation";
import { useUnistyles } from "react-native-unistyles";

export default function AuthLayout() {
  const { colors } = useUnistyles().theme;

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.onSurface,
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="sign-in"
        options={{ header: () => <AppHeader />, title: "Sign in" }}
      />
      <Stack.Screen name="sign-up" options={{ title: "Sign up" }} />
    </Stack>
  );
}
