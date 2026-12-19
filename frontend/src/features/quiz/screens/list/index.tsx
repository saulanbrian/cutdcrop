import { ThemedScreen, TransparentModalView } from "@/src/components/ui";
import { useCallback, useState } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { QuizListItem } from "@/src/api/types/quiz";
import QuizListSection from "./QuizListSection";
import QuizCard from "./QuizCard";
import QuizActions from "./QuizActions";

function QuizListScreen() {
  const [pressedQuiz, setPressedQuiz] = useState<QuizListItem>();

  const clearSelection = useCallback(() => {
    setPressedQuiz(undefined);
  }, []);

  return (
    <ThemedScreen style={styles.screen}>
      <QuizListSection onPressQuiz={setPressedQuiz} />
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
