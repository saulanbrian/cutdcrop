import { ThemedScreen } from "@/src/components/ui";
import LottieView from "lottie-react-native";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import SignInForm from "./components/SignInForm";

function SignInScreen() {

  return (
    <ThemedScreen style={styles.screen}>
      <View style={styles.hero}>
        <LottieView
          source={require("@/assets/lotties/welcome_character.json")}
          style={styles.lottieView}
          autoPlay
        />
      </View>
      <SignInForm />
    </ThemedScreen>
  )
}

const styles = StyleSheet.create(theme => ({
  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: theme.space.lg,
  },
  screen: {
    paddingHorizontal: 0,
  },
  lottieView: {
    width: "85%",
    aspectRatio: 1,
  },
}))

export default SignInScreen
