import { LoadingScreen } from "@/src/components/ui";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import SummaryStackNavigator from "./summary";
import AuthStackNavigator from "./auth";
import { linking } from "./linking";
import { RootNavigatorParamList } from "./types";
import { navigationRef } from "./navigation-ref";
import { useUnistyles } from "react-native-unistyles";
import { Dimensions } from "react-native";
import { CustomDrawerContent } from "@/src/components/navigation";
import { FontAwesome } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import * as Fonts from "expo-font";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/supabase/client";
import QuizStackNavigator from "./quiz";
import DrawerContextProvider, { useDrawer } from "@/src/context/DrawerContext";
import * as SystemNavigationBar from "expo-navigation-bar";

SystemNavigationBar.setVisibilityAsync("hidden");

async function loadFonts() {
  try {
    await Fonts.loadAsync(FontAwesome.font);
  } catch {
    return;
  }
}

export default function RootNavigator() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  useEffect(() => {
    (async () => {
      loadFonts();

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
            <DrawerContextProvider>
              <MainDrawerNavigator />
            </DrawerContextProvider>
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

const Drawer = createDrawerNavigator<Omit<RootNavigatorParamList, "Auth">>();

const MainDrawerNavigator = () => {
  const { theme } = useUnistyles();
  const { colors, radius, space } = theme;
  const { options } = useDrawer();

  return (
    <Drawer.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        drawerType: "slide",
        drawerStyle: {
          backgroundColor: colors.surface,
        },
        drawerActiveTintColor: colors.onAccent,
        drawerInactiveTintColor: colors.textSecondary,
        drawerActiveBackgroundColor: colors.brand,
        drawerInactiveBackgroundColor: "transparent",
        drawerItemStyle: {
          marginBottom: space.xs,
          borderRadius: radius.md,
        },
        drawerIcon: ({ color, focused, size }) => {
          let icon = null;

          switch (route.name) {
            case "Summary":
              icon = focused ? "folder" : "folder-o";
              break;
            case "Quiz":
              icon = focused ? "play-circle" : "play-circle-o";
              break;
          }

          return <FontAwesome name={icon as any} size={size} color={color} />;
        },
        sceneStyle: {
          backgroundColor: colors.canvas,
        },
        swipeEdgeWidth: Dimensions.get("screen").width / 2,
        swipeMinDistance: 20,
        swipeEnabled: options.swipeEnabled,
      })}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name={"Summary"} component={SummaryStackNavigator} />
      <Drawer.Screen
        name={"Quiz"}
        component={QuizStackNavigator}
        options={{ lazy: false }}
      />
    </Drawer.Navigator>
  );
};
