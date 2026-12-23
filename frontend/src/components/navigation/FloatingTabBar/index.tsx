import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import TabBarActionButton from "./TabBarActionButton";
import TabBarChip from "./TabBarChip";
import { useActionSwap } from "./use-action-swap";
import type { TabBarAction } from "./types";

type FloatingTabBarProps = BottomTabBarProps & {
  actions: Record<string, TabBarAction>;
};

/**
 * Docked bottom tab bar: a bordered pill switcher on the left and the focused
 * tab's round create action on the right. The create action swaps on a tab
 * change so its new purpose is clear.
 */
function FloatingTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  actions,
}: FloatingTabBarProps) {
  const { theme } = useUnistyles();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const focusedTab = state.routes[state.index];
  const action = actions[focusedTab.name];

  const { shownAction, style: actionStyle } = useActionSwap(action);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.container,
        { paddingBottom: insets.bottom + theme.space.sm },
      ]}
    >
      <View style={styles.group}>
        <View style={styles.bar}>
          {state.routes
            .filter((route) => route.name in actions)
            .map((route) => (
              <TabBarChip
                key={route.key}
                route={route}
                options={descriptors[route.key].options}
                focused={state.index === state.routes.indexOf(route)}
                emitter={emitter}
                navigateToTab={navigateToTab}
              />
            ))}
        </View>

        {shownAction ? (
          <TabBarActionButton
            action={shownAction}
            style={actionStyle}
            onPress={() => router.navigate(shownAction.href)}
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
    paddingTop: theme.space.sm,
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

export { TAB_ACTIONS, TAB_BAR_HEIGHT } from "./constants";
export type { TabBarAction, TabName } from "./types";
export default FloatingTabBar;
