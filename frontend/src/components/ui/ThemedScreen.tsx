import { View, ViewProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type ThemedScreenProps = ViewProps & {
  center?: boolean
  /** Horizontal screen padding. Turn off for screens that pad their own content. */
  padded?: boolean
}

function ThemedScreen({
  style,
  center,
  padded = true,
  ...props
}: ThemedScreenProps) {

  return (
    <View
      style={[
        styles.container,
        !padded && styles.unpadded,
        center && styles.centered,
        style,
      ]}
      {...props}
    />
  )
}


const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
    backgroundColor: theme.colors.background
  },
  unpadded: {
    paddingHorizontal: 0,
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
}))

export default ThemedScreen
