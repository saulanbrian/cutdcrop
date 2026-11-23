import { DrawerActions, useNavigation } from "@react-navigation/native";
import { FontAwesome } from "@expo/vector-icons";
import { useUnistyles } from "react-native-unistyles";
import { IconButton } from "@/src/components/ui";

function DrawerToggle() {
  const navigation = useNavigation()
  const { theme } = useUnistyles()

  return (
    <IconButton
      label="Open navigation"
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
    >
      <FontAwesome
        name="bars"
        size={theme.size.icon.lg}
        color={theme.colors.textPrimary}
      />
    </IconButton>
  )
}

export default DrawerToggle
