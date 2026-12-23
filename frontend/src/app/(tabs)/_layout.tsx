import { Tabs } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useUnistyles } from "react-native-unistyles";
import {
  FloatingTabBar,
  MainHeader,
  TAB_ACTIONS,
  TAB_BAR_HEIGHT,
} from "@/src/components/navigation";
import type { TabName } from "@/src/components/navigation";
import type { BottomTabBarProps } from "expo-router/js-tabs";

type TabIcon = keyof typeof MaterialIcons.glyphMap;

const TAB_ICONS: Record<TabName, TabIcon> = {
  summary: "menu-book",
  quiz: "quiz",
};

export default function TabsLayout() {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();

  /** Space the docked bar occupies: bar + safe area + gap above. */
  const tabBarClearance = insets.bottom + TAB_BAR_HEIGHT + theme.space.md;

  return (
    <Tabs
      tabBar={(props: BottomTabBarProps) => (
        <FloatingTabBar {...props} actions={TAB_ACTIONS} />
      )}
      screenOptions={({ route }) => {
        const icon = TAB_ICONS[route.name as keyof typeof TAB_ICONS];

        return {
          headerShown: true,
          header: () => <MainHeader />,
          sceneStyle: {
            backgroundColor: theme.colors.background,
            paddingBottom: tabBarClearance,
          },
          tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
          tabBarIcon: ({ color, size: iconSize }) => (
            <MaterialIcons
              name={icon}
              size={iconSize}
              color={typeof color === "string" ? color : theme.colors.onSurface}
            />
          ),
        };
      }}
    >
      <Tabs.Screen name="summary" options={{ title: "Summaries" }} />
      <Tabs.Screen name="quiz" options={{ title: "Quizzes" }} />
    </Tabs>
  );
}
