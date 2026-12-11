import { StyleProp, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { AppLogo, ThemedText } from "@/src/components/ui";
import UserBadge from "./UserBadge";

function MainHeader({ style }: { style?: StyleProp<ViewStyle> }) {
  const { theme } = useUnistyles();
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { paddingTop: top + theme.space.md }, style]}
    >
      <View style={styles.brand}>
        <AppLogo
          style={{ height: theme.size.header.logo }}
          accessibilityLabel="Cut D' Crop"
        />
        <ThemedText variant="title3" numberOfLines={1} style={styles.name}>
          Cut D&apos; Crop
        </ThemedText>
      </View>
      <UserBadge />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: theme.size.hit,
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.md,
    backgroundColor: theme.colors.header,
    borderBottomWidth: theme.border.hairline,
    borderBottomColor: theme.colors.border,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm,
    flexShrink: 1,
  },
  name: {
    flexShrink: 1,
  },
}));

export default MainHeader;
