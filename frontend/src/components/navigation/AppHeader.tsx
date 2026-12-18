import { View } from "react-native";
import { AppLogo, ThemedText } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function AppHeader() {

  const { top } = useSafeAreaInsets()

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: top
        }
      ]}
    >
      <AppLogo />
      <ThemedText variant="wordmark">
        Cut D&apos; Crop
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    minHeight: theme.size.control.lg,
    paddingHorizontal: theme.space.lg,
    gap: theme.space.md,
    alignItems: "center",
    backgroundColor: theme.colors.background,
    borderBottomWidth: theme.border.hairline,
    borderBottomColor: theme.colors.outlineVariant,
  },
}))

export default AppHeader
