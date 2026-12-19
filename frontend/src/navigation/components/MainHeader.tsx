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
      style={[styles.container, { paddingTop: top + theme.space.lg }, style]}
    >
      <View style={styles.brand}>
        <View style={styles.logoFrame}>
          <AppLogo style={styles.logo} accessibilityLabel="Cut D' Crop" />
        </View>
        <ThemedText variant="wordmark" numberOfLines={1} style={styles.name}>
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
    gap: theme.space.lg,
    minHeight: theme.size.hit,
    paddingHorizontal: theme.space.page,
    paddingBottom: theme.space.lg,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: theme.border.outline,
    borderBottomColor: theme.colors.outlineVariant,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm,
    flexShrink: 1,
  },
  logoFrame: {
    width: theme.size.header.logo,
    height: theme.size.header.logo,
    borderRadius: theme.radius.card,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outlineVariant,
    backgroundColor: theme.colors.surfaceContainerLow,
    overflow: "hidden",
  },
  logo: {
    width: theme.size.header.logo,
    height: theme.size.header.logo,
  },
  name: {
    flexShrink: 1,
  },
}));

export default MainHeader;
