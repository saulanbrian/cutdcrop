import { PropsWithChildren } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import PressableSurface from "./PressableSurface";

export type ActionTileProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}>;

/** Stitch `button-secondary` laid out as a vertical icon + label tile. */
function ActionTile({
  style,
  onPress,
  disabled,
  accessibilityLabel,
  children,
}: ActionTileProps) {
  const { theme } = useUnistyles();

  return (
    <PressableSurface
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      haptic="impact"
      onPress={onPress}
      overlayRadius={theme.radius.md}
      style={[styles.tile, style]}
    >
      {children}
    </PressableSurface>
  );
}

const styles = StyleSheet.create((theme) => ({
  tile: {
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderRadius: theme.radius.md,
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
}));

export default ActionTile;
