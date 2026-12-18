import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type AvatarProps = {
  /** Image URL. Without one, a person icon replaces the picture. */
  uri?: string | null
  size: number
  label?: string
}

/**
 * Round avatar. The fallback is a neutral person icon, never the app logo: an
 * account without a picture should not look like the app itself.
 */
function Avatar({ uri, size, label }: AvatarProps) {

  const { theme } = useUnistyles()

  const shape = {
    width: size,
    height: size,
    borderRadius: theme.radius.full,
    borderWidth: theme.border.outline,
    borderColor: theme.colors.outlineVariant,
  }

  if (!uri) {
    return (
      <View style={[styles.fallback, shape]}>
        <Ionicons
          name="person"
          size={Math.round(size / 2)}
          color={theme.colors.outline}
        />
      </View>
    )
  }

  return (
    <Image
      source={{ uri }}
      style={shape}
      contentFit="cover"
      cachePolicy="memory-disk"
      accessibilityLabel={label}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  fallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surfaceContainerLowest,
  },
}))

export default Avatar
