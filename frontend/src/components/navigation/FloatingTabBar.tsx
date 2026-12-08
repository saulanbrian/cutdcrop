import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { useEffect } from "react";
import { Keyboard, Platform, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PressableScale, ThemedText } from "@/src/components/ui";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

/** Bar content height above the bottom safe-area inset. */
export const TAB_BAR_HEIGHT = 64;

/** Root list screens — the only routes that show the tab bar. */
export const TAB_BAR_ROOT_ROUTES = ["SummaryList", "QuizList"];

/**
 * Floating rounded tab bar, centered and sized to its tabs. Active tab renders
 * a brand pill chip; inactive tabs sit directly on the raised bar. Only shown
 * on the root list screens; slides away while the keyboard is open.
 */
function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { theme } = useUnistyles();
  const { space, radius, size, colors } = theme;
  const insets = useSafeAreaInsets();

  const translateY = useSharedValue(0);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, () => {
      translateY.value = withTiming(TAB_BAR_HEIGHT + insets.bottom + space.xl, {
        duration: 180,
      });
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      translateY.value = withTiming(0, { duration: 180 });
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [insets.bottom, space.xl, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const focusedTab = state.routes[state.index];
  const focusedRouteName = getFocusedRouteNameFromRoute(focusedTab);
  const hidden =
    focusedRouteName != null &&
    !TAB_BAR_ROOT_ROUTES.includes(focusedRouteName);

  if (hidden) return null;

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.container,
        { bottom: insets.bottom + space.md },
        animatedStyle,
      ]}
    >
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const focused = state.index === index;

          const label =
            typeof options.tabBarLabel === "string"
              ? options.tabBarLabel
              : options.title ?? route.name;

          const inactiveTint =
            options.tabBarInactiveTintColor ?? colors.textSecondary;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: "tabLongPress", target: route.key });
          };

          return (
            <View key={route.key} style={styles.item}>
              <PressableScale
                accessibilityLabel={
                  options.tabBarAccessibilityLabel ?? label
                }
                accessibilityRole="button"
                accessibilityState={{ selected: focused }}
                feedback="row"
                haptic="selection"
                overlayRadius={radius.full}
                onPress={onPress}
                onLongPress={onLongPress}
                style={[styles.chip, focused && styles.chipActive]}
              >
                {options.tabBarIcon?.({
                  focused,
                  color: focused ? colors.onAccent : inactiveTint,
                  size: size.icon.xl,
                })}
                <ThemedText
                  variant="caption"
                  tone={focused ? "onAccent" : "secondary"}
                  numberOfLines={1}
                >
                  {label}
                </ThemedText>
              </PressableScale>
            </View>
          );
        })}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  bar: {
    height: TAB_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.sm,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.raised,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.border,
    boxShadow: theme.elevation.raised,
  },
  item: {
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.sm,
    minWidth: theme.size.hit * 3,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xs,
    borderRadius: theme.radius.full,
  },
  chipActive: {
    backgroundColor: theme.colors.brand,
  },
}));

export default FloatingTabBar;
