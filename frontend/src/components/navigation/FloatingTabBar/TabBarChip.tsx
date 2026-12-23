import type { BottomTabBarProps } from "expo-router/js-tabs";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ThemedButton } from "@/src/components/ui";

type TabBarChipProps = {
  route: BottomTabBarProps["state"]["routes"][number];
  options: BottomTabBarProps["descriptors"][string]["options"];
  focused: boolean;
  emitter: BottomTabBarProps["emitter"];
  navigateToTab: BottomTabBarProps["navigateToTab"];
};

/**
 * One tab. The focused tab sits on a primary pill; idle tabs sit on the bar
 * with the inactive tint.
 */
function TabBarChip({
  route,
  options,
  focused,
  emitter,
  navigateToTab,
}: TabBarChipProps) {
  const { theme } = useUnistyles();
  const { colors, radius, size } = theme;

  const label =
    typeof options.tabBarLabel === "string"
      ? options.tabBarLabel
      : (options.title ?? route.name);

  const inactiveTint = options.tabBarInactiveTintColor ?? colors.onSurfaceVariant;

  const onPress = () => {
    const event = emitter.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!focused && !event.defaultPrevented) {
      navigateToTab(route.key);
    }
  };

  const onLongPress = () => {
    emitter.emit({ type: "tabLongPress", target: route.key });
  };

  return (
    <View style={styles.item}>
      <ThemedButton
        accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
        accessibilityState={{ selected: focused }}
        variant="ghost"
        haptic="selection"
        overlayColor={
          focused ? colors.primaryContainer : colors.surfaceContainerLow
        }
        overlayRadius={radius.full}
        onPress={onPress}
        onLongPress={onLongPress}
        style={[styles.chip, focused && styles.chipActive]}
        icon={options.tabBarIcon?.({
          focused,
          color: focused ? colors.onPrimary : inactiveTint,
          size: size.icon.inline,
        })}
        title={label}
        textVariant="labelLg"
        textTone={focused ? "onAccent" : "secondary"}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  item: {
    alignItems: "center",
    justifyContent: "center",
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.sm,
    minHeight: theme.size.tabChip,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.sm,
    borderRadius: theme.radius.full,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
  },
}));

export default TabBarChip;
