import { Image, ImageProps } from "expo-image";
import { StyleSheet } from "react-native-unistyles";

type AppLogoProps = Omit<ImageProps, "source">

function AppLogo({ style, ...props }: AppLogoProps) {

  return <Image
    source={require("@/assets/images/logo.jpeg")}
    cachePolicy={"memory-disk"}
    contentFit="cover"
    style={[styles.image, style]}
    {...props}
  />
}

const styles = StyleSheet.create(theme => ({
  image: {
    height: theme.size.control.md,
    aspectRatio: 1,
    borderRadius: theme.radius.card
  }
}))

export default AppLogo
