import { useEffect } from "react";
import { Pressable, View } from "react-native";
import * as Haptics from "expo-haptics";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { AnimatedThemedText } from "./ThemedText";
import { useReduceMotion } from "./use-reduce-motion";

export type FilterChipOption<T extends string = string> = {
  key: T;
  label: string;
  count: number;
};

type FilterChipsProps<T extends string> = {
  options: FilterChipOption<T>[];
  value: T;
  onChange: (key: T) => void;
};

function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: FilterChipsProps<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <FilterChip
          key={option.key}
          option={option}
          selected={option.key === value}
          onPress={() => onChange(option.key)}
        />
      ))}
    </View>
  );
}

function FilterChip<T extends string>({
  option,
  selected,
  onPress,
}: {
  option: FilterChipOption<T>;
  selected: boolean;
  onPress: () => void;
}) {
  const { theme } = useUnistyles();
  const reduceMotion = useReduceMotion();
  const progress = useSharedValue(selected ? 1 : 0);

  const inactiveBackground = theme.colors.surfaceContainerLowest;
  const activeBackground = theme.colors.primary;
  const inactiveBorder = theme.colors.outlineVariant;
  const inactiveText = theme.colors.onSurfaceVariant;
  const activeText = theme.colors.onPrimary;

  useEffect(() => {
    const target = selected ? 1 : 0;
    progress.value = reduceMotion
      ? target
      : withTiming(target, { duration: theme.motion.fast });
  }, [progress, reduceMotion, selected, theme]);

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [inactiveBackground, activeBackground],
    ),
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [inactiveBorder, activeBackground],
    ),
  }));

  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0, 1], [inactiveText, activeText]),
  }));

  const handlePress = () => {
    void Haptics.selectionAsync();
    onPress();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={{
        top: theme.size.chipHitSlop,
        bottom: theme.size.chipHitSlop,
      }}
      onPress={handlePress}
    >
      <Animated.View style={[styles.chip, containerStyle]}>
        <AnimatedThemedText variant="labelMd" style={labelStyle}>
          {`${option.label} (${option.count})`}
        </AnimatedThemedText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: theme.space.sm,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.xs,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.xs,
    borderRadius: theme.radius.full,
    borderWidth: theme.border.outline,
  },
}));

export default FilterChips;
