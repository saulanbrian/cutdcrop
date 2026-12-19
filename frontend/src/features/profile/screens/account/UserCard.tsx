import { ThemedText, Avatar } from "@/src/components/ui";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { ActivityIndicator, View, ViewProps } from "react-native";
import { useGetProfile } from "@/src/api/queries/profile";

function UserCard({
  style,
  ...props
}: Omit<ViewProps, "children">) {

  const { theme } = useUnistyles()
  const { data: profile, isLoading } = useGetProfile()

  if (isLoading) return <ActivityIndicator color={theme.colors.primary} />

  return (
    <View
      style={[styles.container, style]}
      {...props}
    >
      <Avatar uri={profile?.avatar_url} size={theme.size.control.lg} />
      <ThemedText
        variant="title3"
        numberOfLines={1}
        style={styles.email}
      >
        {profile?.display_name}
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.md,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space.md,
  },
  email: {
    flexShrink: 1,
  },
}))

export default UserCard
