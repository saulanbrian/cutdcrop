import { LoadingScreen } from "@/src/components/ui";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useUnistyles } from "react-native-unistyles";
import { linking } from "./linking";
import { navigationRef } from "./navigation-ref";
import MainTabNavigator from "./MainTabNavigator";
import AuthStackNavigator from "@/src/features/auth/navigation";
import ProfileStackNavigator from "@/src/features/profile/navigation";
import { AppStackParamList } from "./types";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import * as Fonts from "expo-font";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/supabase/client";
import * as SystemNavigationBar from "expo-navigation-bar";

SystemNavigationBar.setVisibilityAsync("hidden");

const RootStack = createNativeStackNavigator<AppStackParamList>();

async function loadFonts() {
  try {
    await Fonts.loadAsync({
      ...FontAwesome.font,
      ...Ionicons.font,
      "InstrumentSerif-Regular": require("@/assets/fonts/InstrumentSerif-Regular.ttf"),
      "PlusJakartaSans-SemiBold": require("@/assets/fonts/PlusJakartaSans-SemiBold.ttf"),
      "PlusJakartaSans-Bold": require("@/assets/fonts/PlusJakartaSans-Bold.ttf"),
      "InstrumentSans-Regular": require("@/assets/fonts/InstrumentSans-Regular.ttf"),
      "InstrumentSans-SemiBold": require("@/assets/fonts/InstrumentSans-SemiBold.ttf"),
      "SourceCodePro-SemiBold": require("@/assets/fonts/SourceCodePro-SemiBold.ttf"),
    });
  } catch {
    return;
  }
}

export default function RootNavigator() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const { theme } = useUnistyles();

  useEffect(() => {
    (async () => {
      await loadFonts();

      const { data } = await supabase.auth.getSession();
      if (data) {
        setSession(data.session);
      } else {
        setSession(null);
      }

      setIsLoadingSession(false);

      supabase.auth.onAuthStateChange((_, session) => {
        setSession(session);
      });
    })();
  }, []);

  return (
    <NavigationContainer linking={linking} ref={navigationRef}>
      <QueryErrorResetBoundary>
        {({ reset }) =>
          session ? (
            <RootStack.Navigator
              screenOptions={{
                animation: "ios_from_right",
                headerStyle: {
                  backgroundColor: theme.colors.surface,
                },
                headerTintColor: theme.colors.onSurface,
                headerTitleStyle: {
                  ...theme.type.headline,
                  color: theme.colors.onSurface,
                },
                headerShadowVisible: false,
                headerBackButtonDisplayMode: "minimal",
              }}
            >
              <RootStack.Screen
                name="Main"
                component={MainTabNavigator}
                options={{ headerShown: false }}
              />
              <RootStack.Screen
                name="Profile"
                component={ProfileStackNavigator}
                options={{ headerShown: false }}
              />
            </RootStack.Navigator>
          ) : isLoadingSession ? (
            <LoadingScreen />
          ) : (
            <AuthStackNavigator />
          )
        }
      </QueryErrorResetBoundary>
    </NavigationContainer>
  );
}
