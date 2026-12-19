import { Stack } from "expo-router";
import { useUnistyles } from "react-native-unistyles";

export default function SummaryLayout() {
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
      <Stack.Screen name="create" options={{ title: "New summary" }} />
      <Stack.Screen name="[id]" options={{ title: "Summary" }} />
      <Stack.Screen name="pdf-preview/[summaryId]" options={{ title: "PDF" }} />
    </Stack>
  );
}
