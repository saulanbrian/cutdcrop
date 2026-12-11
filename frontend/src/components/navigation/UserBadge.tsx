import { NavigationProp, useNavigation } from "@react-navigation/native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useGetProfile } from "@/src/api/queries/profile";
import { Avatar, PressableScale } from "@/src/components/ui";
import { AppStackParamList } from "@/src/navigation/types";

/**
 * Header identity: the avatar alone, at the far right. The display name is not
 * shown — it lives on the profile screen. Opens the profile route above the tabs.
 */
function UserBadge() {
  const { data: profile } = useGetProfile();
  const navigation = useNavigation<NavigationProp<AppStackParamList>>();
  const { theme } = useUnistyles();

  return (
    <PressableScale
      accessibilityLabel="Open profile"
      accessibilityRole="button"
      feedback="icon"
      haptic="selection"
      onPress={() => navigation.navigate("Profile")}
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
    alignItems: "center",
    justifyContent: "center",
    width: theme.size.hit,
    height: theme.size.hit,
    marginRight: theme.space.xs,
    borderRadius: theme.radius.full,
  },
}));

export default UserBadge;
