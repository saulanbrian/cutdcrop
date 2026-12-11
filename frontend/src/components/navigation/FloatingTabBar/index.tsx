import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { TAB_BAR_HEIGHT, TAB_BAR_ROOT_ROUTES } from "./constants";
import TabBarActionButton from "./TabBarActionButton";
import TabBarChip from "./TabBarChip";
import { useActionSwap } from "./use-action-swap";
import type { TabBarAction } from "./types";

type FloatingTabBarProps = BottomTabBarProps & {
  actions: Record<string, TabBarAction>;
};

/**
 * Floating rounded tab bar, sized to its tabs, with the focused tab's create
 * action beside it. Only shown on the root list screens. The create action
 * animates out and in on a tab change so its new purpose is clear.
 */
function FloatingTabBar({
  state,
  descriptors,
  navigation,
  actions,
}: FloatingTabBarProps) {
  const { theme } = useUnistyles();
  const { space } = theme;
  const insets = useSafeAreaInsets();

  const focusedTab = state.routes[state.index];
  const action = actions[focusedTab.name];

  const { shownAction, style: actionStyle } = useActionSwap(action);

  const focusedRouteName = getFocusedRouteNameFromRoute(focusedTab);
  const hidden =
    focusedRouteName != null && !TAB_BAR_ROOT_ROUTES.includes(focusedRouteName);

  if (hidden) return null;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { bottom: insets.bottom + space.md }]}
    >
      <View style={styles.group}>
        <View style={styles.bar}>
          {state.routes.map((route, index) => (
            <TabBarChip
              key={route.key}
              route={route}
              options={descriptors[route.key].options}
              focused={state.index === index}
              navigation={navigation}
            />
          ))}
        </View>

        {shownAction ? (
          <TabBarActionButton
            action={shownAction}
            style={actionStyle}
            onPress={() => {
              navigation.navigate(focusedTab.name, {
                screen: shownAction.route,
              });
            }}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: theme.space.md,
  },
  group: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
  },
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.sm,
    paddingVertical: theme.space.sm,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.raised,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.border,
    boxShadow: theme.elevation.raised,
  },
}));

export { TAB_BAR_HEIGHT, TAB_BAR_ROOT_ROUTES } from "./constants";
export type { TabBarAction } from "./types";
export default FloatingTabBar;
