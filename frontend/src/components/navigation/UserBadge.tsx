import { useRouter } from "expo-router";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useGetProfile } from "@/src/api/queries/profile";
import { Avatar, PressableScale } from "@/src/components/ui";

/**
 * Header identity: the avatar alone, at the far right. The display name is not
 * shown — it lives on the profile screen. Opens the profile route above the tabs.
 */
function UserBadge() {
  const { data: profile } = useGetProfile();
  const router = useRouter();
  const { theme } = useUnistyles();

  return (
    <PressableScale
      accessibilityLabel="Open profile"
      accessibilityRole="button"
      feedback="icon"
      haptic="selection"
      onPress={() => router.navigate("/profile")}
      style={styles.container}
    >
      <Avatar
        uri={profile?.avatar_url}
        size={theme.size.header.avatar}
        label="Profile"
      />
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    width: theme.size.hit,
    height: theme.size.hit,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
  },
}));

export default UserBadge;
