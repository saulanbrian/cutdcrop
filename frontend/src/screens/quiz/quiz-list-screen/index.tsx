import { LoadingScreen, ThemedScreen } from "@/src/components/ui";
import { Suspense } from "react";
import { StyleSheet } from "react-native-unistyles";
import QuizList from "./components/QuizList";

function QuizListScreen() {
  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <QuizList />
      </Suspense>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create(() => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
}));

export default QuizListScreen;
