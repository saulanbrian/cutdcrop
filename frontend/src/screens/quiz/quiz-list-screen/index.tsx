import {
  LoadingScreen,
  ThemedScreen,
  TransparentModalView,
} from "@/src/components/ui";
import { Suspense, useCallback, useState } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { QuizListItem } from "@/src/api/types/quiz";
import QuizListSection from "./components/QuizListSection";
import QuizCard from "./components/QuizList/QuizCard";
import QuizActions from "./components/QuizActions";

function QuizListScreen() {
  const [pressedQuiz, setPressedQuiz] = useState<QuizListItem>();

  const clearSelection = useCallback(() => {
    setPressedQuiz(undefined);
  }, []);

  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <QuizListSection onPressQuiz={setPressedQuiz} />
      </Suspense>
      <TransparentModalView
        visible={!!pressedQuiz}
        onBackdropPress={clearSelection}
      >
        {!!pressedQuiz && (
          <View style={styles.modalContent}>
            <QuizCard {...pressedQuiz} />
            <QuizActions quiz={pressedQuiz} onDismiss={clearSelection} />
          </View>
        )}
      </TransparentModalView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
  modalContent: {
    alignSelf: "stretch",
    gap: theme.space.md,
    padding: theme.space.lg,
  },
}));

export default QuizListScreen;
