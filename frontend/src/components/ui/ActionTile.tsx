import { PropsWithChildren } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import PressableScale from "./PressableScale";

export type ActionTileProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
}>;

function ActionTile({ style, onPress, disabled, children }: ActionTileProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      disabled={disabled}
      feedback="button"
      haptic="impact"
      onPress={onPress}
      style={[styles.tile, disabled && styles.disabled, style]}
    >
      {children}
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  tile: {
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderRadius: theme.radius.md,
    borderCurve: "continuous",
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outlineVariant,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.space.md,
    paddingHorizontal: theme.space.sm,
    gap: theme.space.xs,
    minWidth: theme.size.tile,
  },
  disabled: {
    opacity: 0.5,
  },
}));

export default ActionTile;
