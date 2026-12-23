import { useRouter } from "expo-router";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useGetProfile } from "@/src/api/queries/profile";
import { Avatar, ThemedButton } from "@/src/components/ui";

function UserBadge() {
  const router = useRouter();
  const { data: profile } = useGetProfile();
  const { theme } = useUnistyles();

  return (
    <ThemedButton
      accessibilityLabel="Profile"
      accessibilityRole="button"
      variant="icon"
      haptic="selection"
      onPress={() => router.navigate("/profile")}
      style={styles.container}
      icon={
        <Avatar
          uri={profile?.avatar_url}
          size={theme.size.header.avatar}
          label="Profile"
        />
      }
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    width: theme.size.header.avatar,
    height: theme.size.header.avatar,
    borderWidth: 0,
    backgroundColor: "transparent",
  },
}));

export default UserBadge;
