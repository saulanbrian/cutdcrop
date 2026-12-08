import { Image } from "expo-image";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { StyleSheet } from "react-native-unistyles";
import { useGetProfile } from "@/src/api/queries/profile";
import { PressableScale, ThemedText } from "@/src/components/ui";
import { AppStackParamList } from "@/src/navigation/types";

/**
 * Header identity: display name with the avatar trailing at the far right.
 * Opens the profile route above the tabs.
 */
function UserBadge() {
  const { data: profile } = useGetProfile();
  const navigation = useNavigation<NavigationProp<AppStackParamList>>();

  return (
    <PressableScale
      accessibilityLabel="Open profile"
      accessibilityRole="button"
      feedback="icon"
      haptic="selection"
      onPress={() => navigation.navigate("Profile")}
      style={styles.container}
    >
      <ThemedText variant="headline" numberOfLines={1} style={styles.name}>
        {profile?.display_name}
      </ThemedText>
      <Image
        source={profile?.avatar_url ?? require("@/assets/images/new-icon.png")}
        style={styles.avatar}
        contentFit="cover"
        accessibilityLabel="Profile"
      />
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.sm,
    marginRight: theme.space.xs,
  },
  name: {
    flexShrink: 1,
  },
  avatar: {
    height: theme.size.control.sm,
    aspectRatio: 1,
    borderRadius: theme.radius.full,
  },
}));

export default UserBadge;
