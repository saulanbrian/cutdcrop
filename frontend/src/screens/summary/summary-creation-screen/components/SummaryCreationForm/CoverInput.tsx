import { PressableScale } from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { decode } from "base64-arraybuffer";
import { Image } from "expo-image";
import * as FileSystem from "expo-file-system"
import * as ImagePicker from "expo-image-picker"
import { useCallback } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { CreationCover } from "@/src/screens/summary/summary-creation-screen/hooks/use-summary-creation-form";

type CoverInputProps = {
  cover: CreationCover | null;
  onChange: (cover: CreationCover | null) => void;
}

/**
 * The cover poster that sits next to the title: it shows the picked image,
 * which is also how the summary card will look.
 */
function CoverInput({ cover, onChange }: CoverInputProps) {

  const { theme } = useUnistyles()

  const pickImage = useCallback(async () => {
    const { assets, canceled } = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      base64: false,
      aspect: [9, 12]
    })
    if (canceled || assets.length < 1) {
      Toast.show({
        type: "error",
        text1: "Unknown error occured, please try again",
      })
      return
    }
    const image = assets[0]
    const b64 = await FileSystem.readAsStringAsync(
      image.uri,
      { encoding: 'base64' }
    )
    const coverArrayBuffer = decode(b64)
    onChange({
      file: coverArrayBuffer,
      fileName: image.fileName ?? "cover_image.jpeg",
      uri: image.uri,
    })
  }, [onChange])

  return (
    <View style={styles.poster}>
      <PressableScale
        accessibilityLabel={cover ? "Replace cover image" : "Add cover image"}
        accessibilityRole="button"
        feedback="button"
        haptic="impact"
        onPress={pickImage}
        overlayRadius={theme.radius.md}
        style={styles.touch}
      >
        {cover ? (
          <Image
            source={{ uri: cover.uri }}
            style={styles.image}
            contentFit="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons
              name="image-outline"
              size={theme.size.icon.md}
              color={theme.colors.outline}
            />
          </View>
        )}
      </PressableScale>
      {cover ? (
        <PressableScale
          accessibilityLabel="Remove cover image"
          accessibilityRole="button"
          feedback="icon"
          haptic="selection"
          onPress={() => onChange(null)}
          style={styles.remove}
        >
          <Ionicons
            name="close"
            size={theme.size.icon.xs}
            color={theme.colors.onPrimary}
          />
        </PressableScale>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  poster: {
    width: theme.size.poster,
  },
  touch: {
    borderRadius: theme.radius.md,
  },
  image: {
    aspectRatio: 3 / 4,
    borderRadius: theme.radius.md,
    width: "100%",
  },
  placeholder: {
    alignItems: "center",
    aspectRatio: 3 / 4,
    backgroundColor: theme.colors.surfaceContainerLow,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.radius.md,
    borderWidth: theme.border.hairline,
    justifyContent: "center",
    width: "100%",
  },
  remove: {
    alignItems: "center",
    backgroundColor: theme.colors.onSurface,
    borderRadius: theme.radius.full,
    height: theme.size.icon.lg,
    justifyContent: "center",
    position: "absolute",
    right: -theme.space.xs,
    top: -theme.space.xs,
    width: theme.size.icon.lg,
  },
}))

export default CoverInput
