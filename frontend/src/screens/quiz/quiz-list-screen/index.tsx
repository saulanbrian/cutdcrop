import {
  LoadingScreen,
  ThemedScreen,
  TransparentModalView,
  TransparentModalViewRef,
  FloatingActionButton,
} from "@/src/components/ui";
import { Suspense, useRef } from "react";
import { StyleSheet } from "react-native-unistyles";
import QuizCreationModalContent from "./components/QuizCreationModalContent";
import QuizList from "./components/QuizList";

function QuizListScreen() {
  const modalRef = useRef<TransparentModalViewRef>(null);

  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <QuizList />
      </Suspense>
      <FloatingActionButton
        label="New quiz"
        icon="create"
        onPress={() => {
          modalRef.current?.toggle();
        }}
      />
      <TransparentModalView ref={modalRef}>
        <QuizCreationModalContent toggle={() => modalRef.current?.toggle()} />
      </TransparentModalView>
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
