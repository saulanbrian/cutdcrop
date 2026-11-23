import ThemedScreen from "./ThemedScreen";
import LottieView from "lottie-react-native"
import { StyleSheet } from "react-native-unistyles";

function LoadingScreen() {
  return (
    <ThemedScreen center>
      <LottieView
        source={require("@/assets/lotties/loader.json")}
        autoPlay
        style={styles.lottieView}
      />
    </ThemedScreen>
  )
}

const styles = StyleSheet.create({
  // The loader artwork has a fixed optical size; it is not a layout token.
  lottieView: {
    height: 200,
    width: 200
  }
})

export default LoadingScreen
