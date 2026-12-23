import { useSession } from "@/src/api/hooks/auth/use-session";
import { LoadingScreen } from "@/src/components/ui";
import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Redirect, SplashScreen } from "expo-router";
import * as Fonts from "expo-font";
import * as SystemNavigationBar from "expo-navigation-bar";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

async function loadFonts() {
  try {
    await Fonts.loadAsync({
      ...FontAwesome.font,
      ...Ionicons.font,
      ...MaterialIcons.font,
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

/** Boot screen: resolves fonts and session, then routes to auth or the tabs. */
export default function Index() {
  const { session, isLoading } = useSession();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    SystemNavigationBar.setVisibilityAsync("hidden");

    (async () => {
      await loadFonts();
      setFontsLoaded(true);
      await SplashScreen.hideAsync();
    })();
  }, []);

  if (isLoading || !fontsLoaded) return <LoadingScreen />;

  return <Redirect href={session ? "/summary" : "/auth/sign-in"} />;
}
