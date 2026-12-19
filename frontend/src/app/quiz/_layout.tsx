import { Stack } from "expo-router";
import { useUnistyles } from "react-native-unistyles";

export default function QuizLayout() {
  const { theme } = useUnistyles();

  return (
    <Stack
      screenOptions={{
        animation: "ios_from_right",
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.onSurface,
        headerTitleStyle: {
          ...theme.type.headline,
          color: theme.colors.onSurface,
        },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <Stack.Screen name="create" options={{ title: "New quiz" }} />
      <Stack.Screen name="play/[id]" options={{ title: "Quiz" }} />
      <Stack.Screen name="result/[id]" options={{ title: "Results" }} />
    </Stack>
  );
}
