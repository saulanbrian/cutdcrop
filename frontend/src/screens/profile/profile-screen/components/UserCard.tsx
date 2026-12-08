import { ThemedText } from "@/src/components/ui";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Image } from "expo-image"
import { ActivityIndicator, View, ViewProps } from "react-native";
import { useGetProfile } from "@/src/api/queries/profile";

function UserCard({
  style,
  ...props
}: Omit<ViewProps, "children">) {

  const { theme } = useUnistyles()
  const { data: profile, isLoading } = useGetProfile()

  if (isLoading) return <ActivityIndicator color={theme.colors.brand} />

  return (
    <View
      style={[styles.container, style]}
      {...props}
    >
      <Image
        source={profile?.avatar_url ?? require("@/assets/images/new-icon.png")}
        style={styles.image}
        contentFit={"cover"}
      />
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
  image: {
    borderRadius: theme.radius.full,
    height: theme.size.control.lg,
    aspectRatio: 1
  }
}))

export default UserCard
