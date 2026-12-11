import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useUnistyles } from "react-native-unistyles";
import {
  FloatingTabBar,
  TAB_BAR_HEIGHT,
  TAB_BAR_ROOT_ROUTES,
} from "@/src/components/navigation";
import type { TabBarAction } from "@/src/components/navigation";
import { useQuizRealtimeSync } from "@/src/api/cache/quiz";
import { useSummaryRealtimeSync } from "@/src/api/cache/summary";
import QuizStackNavigator from "./quiz";
import SummaryStackNavigator from "./summary";
import { MainTabParamList } from "./types";

type TabIcon = {
  focused: keyof typeof Ionicons.glyphMap;
  idle: keyof typeof Ionicons.glyphMap;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, TabIcon> = {
  Summary: { focused: "library", idle: "library-outline" },
  Quiz: { focused: "help-circle", idle: "help-circle-outline" },
};

/** Create action beside the bar — one per tab, since each tab makes its own item. */
const TAB_ACTIONS: Record<keyof MainTabParamList, TabBarAction> = {
  Summary: { label: "Summarize", icon: "add", route: "SummaryCreation" },
  Quiz: { label: "New quiz", icon: "sparkles", route: "QuizCreation" },
};

function MainTabNavigator() {
  useSummaryRealtimeSync();
  useQuizRealtimeSync();
  const { theme } = useUnistyles();
  const { colors, space } = theme;
  const insets = useSafeAreaInsets();

  /** Space the floating bar occupies: gap below + bar + gap above. */
  const tabBarClearance = insets.bottom + space.md + TAB_BAR_HEIGHT + space.md;

  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} actions={TAB_ACTIONS} />}
      screenOptions={({ route }) => {
        const focusedRouteName = getFocusedRouteNameFromRoute(route);
        const hideTabBar =
          focusedRouteName != null &&
          !TAB_BAR_ROOT_ROUTES.includes(focusedRouteName);
        const icon = TAB_ICONS[route.name];

        return {
          headerShown: false,
          sceneStyle: {
            backgroundColor: colors.canvas,
            paddingBottom: hideTabBar ? 0 : tabBarClearance,
          },
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarIcon: ({ focused, color, size: iconSize }) => (
            <Ionicons
              name={focused ? icon.focused : icon.idle}
              size={iconSize}
              color={color}
            />
          ),
        };
      }}
    >
      <Tab.Screen
        name="Summary"
        component={SummaryStackNavigator}
        options={{ title: "Summaries" }}
      />
      <Tab.Screen
        name="Quiz"
        component={QuizStackNavigator}
        options={{ title: "Quizzes" }}
      />
    </Tab.Navigator>
  );
}

export default MainTabNavigator;
