import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { TAB_BAR_ROOT_ROUTES } from "./constants";
import TabBarActionButton from "./TabBarActionButton";
import TabBarChip from "./TabBarChip";
import { useActionSwap } from "./use-action-swap";
import type { TabBarAction } from "./types";

type FloatingTabBarProps = BottomTabBarProps & {
  actions: Record<string, TabBarAction>;
};

/**
 * Docked bottom tab bar: a bordered pill switcher on the left and the focused
 * tab's round create action on the right. Only shown on the root list screens.
 * The create action swaps on a tab change so its new purpose is clear.
 */
function FloatingTabBar({
  state,
  descriptors,
  navigation,
  actions,
}: FloatingTabBarProps) {
  const { theme } = useUnistyles();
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
      style={[
        styles.container,
        { paddingBottom: insets.bottom + theme.space.md },
      ]}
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
    bottom: 0,
    backgroundColor: theme.colors.surface,
    borderTopWidth: theme.border.outline,
    borderTopColor: theme.colors.outlineVariant,
    paddingHorizontal: theme.space.page,
    paddingTop: theme.space.md,
  },
  group: {
    minHeight: theme.size.action,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.space.md,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    padding: theme.space.xs,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderWidth: theme.border.outline,
    borderColor: theme.colors.outlineVariant,
  },
}));

export { TAB_BAR_HEIGHT, TAB_BAR_ROOT_ROUTES } from "./constants";
export type { TabBarAction } from "./types";
export default FloatingTabBar;
