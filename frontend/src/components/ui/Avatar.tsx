import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

type AvatarProps = {
  /** Image URL. Without one, a person icon replaces the picture. */
  uri?: string | null;
  size: number;
  label?: string;
};

function Avatar({ uri, size, label }: AvatarProps) {
  const { theme } = useUnistyles();

  const shape = {
    width: size,
    height: size,
    borderRadius: theme.radius.full,
    borderWidth: theme.border.outline,
    borderColor: theme.colors.outlineVariant,
  };

  if (!uri) {
    return (
      <View style={[styles.fallback, shape]} accessibilityLabel={label}>
        <MaterialIcons
          name="person"
          size={theme.size.icon.md}
          color={theme.colors.onSurface}
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={shape}
      contentFit="cover"
      cachePolicy="memory-disk"
      accessibilityLabel={label}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  fallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.surfaceContainerLowest,
  },
}));

export default Avatar;
