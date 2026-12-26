import { Stack } from "expo-router";
import {
  QueryClient,
  QueryClientProvider,
  QueryErrorResetBoundary,
} from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { LogBox } from "react-native";
import Toast from "react-native-toast-message";
import { toastConfig } from "@/src/toast-config";
import { useSession } from "@/src/api/hooks/auth/use-session";
import { useSummaryRealtimeSync } from "@/src/api/cache/summary";
import { useQuizRealtimeSync } from "@/src/api/cache/quiz";

LogBox.ignoreLogs(["Dependencies should only be used on the web"]);

const queryClient = new QueryClient();

/** Mounted once so a list screen unmounting never drops realtime events. */
function RealtimeSync() {
  useSummaryRealtimeSync();
  useQuizRealtimeSync();
  return null;
}

export default function RootLayout() {
  const { session } = useSession();

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <RealtimeSync />
        <GestureHandlerRootView>
          <BottomSheetModalProvider>
            <QueryErrorResetBoundary>
              {() => (
                <Stack
                  screenOptions={{
                    headerShown: false,
                    animation: "ios_from_right",
                  }}
                >
                  <Stack.Screen name="index" />
                  <Stack.Screen name="auth" />
                  <Stack.Protected guard={!!session}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="summary" />
                    <Stack.Screen name="quiz" />
                    <Stack.Screen
                      name="quiz-create"
                      options={{
                        presentation: "transparentModal",
                        animation: "fade",
                        contentStyle: { backgroundColor: "transparent" },
                      }}
                    />
                    <Stack.Screen
                      name="profile/index"
                      options={{ headerShown: true, title: "Profile" }}
                    />
                    <Stack.Screen name="creation-success/[kind]" />
                  </Stack.Protected>
                </Stack>
              )}
            </QueryErrorResetBoundary>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
        <Toast config={toastConfig} />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
