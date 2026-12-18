import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { ThemedScreen, ThemedText, ThemedView } from "@/src/components/ui";
import LogoutButton from "./components/LogoutButton";
import UserCard from "./components/UserCard";

function ProfileScreen() {
  return (
    <ThemedScreen style={styles.screen}>
      <ThemedView level="raised" style={styles.card}>
        <UserCard />
      </ThemedView>
      <LogoutButton />
      <View style={styles.footer}>
        <ThemedText variant="caption" tone="tertiary">
          Cut D&apos; Crop v2.0.0
        </ThemedText>
        <ThemedText variant="caption" tone="tertiary">
          © 2026 | Brian Saulan
        </ThemedText>
      </View>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    gap: theme.space.xl,
    paddingTop: theme.space.xl,
  },
  card: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outlineVariant,
    boxShadow: theme.elevation.card,
    overflow: "hidden",
  },
  footer: {
    marginTop: "auto",
    alignItems: "center",
    gap: theme.space.xxs,
    paddingVertical: theme.space.lg,
  },
}));

export default ProfileScreen;
