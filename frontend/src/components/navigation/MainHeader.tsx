import { StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { AppLogo } from "@/src/components/ui";
import UserBadge from "./UserBadge";

/**
 * Header for the main tab screens only: logo left, identity right, no title.
 * Rendered as a JS header so it can carry vertical breathing room above and
 * below that the native stack bar cannot.
 */
function MainHeader({ style }: { style?: StyleProp<ViewStyle> }) {
  const { theme } = useUnistyles();
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { paddingTop: top + theme.space.lg }, style]}
    >
      <AppLogo
        style={{ height: theme.size.icon.xl }}
        accessibilityLabel="Cut D' Crop"
      />
      <UserBadge />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.md,
    backgroundColor: theme.colors.header,
    borderBottomWidth: theme.border.hairline,
    borderBottomColor: theme.colors.border,
  },
}));

export default MainHeader;
