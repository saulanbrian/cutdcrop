import {
  LoadingScreen,
  ThemedButton,
  ThemedScreen,
  TransparentModalView,
  TransparentModalViewRef,
} from "@/src/components/ui";
import { Suspense, useRef } from "react";
import { View } from "react-native";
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
      <View style={styles.fabShadow}>
        <ThemedButton
          title={"New quiz"}
          style={styles.fab}
          onPress={() => {
            modalRef.current?.toggle();
          }}
        />
      </View>
      <TransparentModalView ref={modalRef}>
        <QuizCreationModalContent toggle={() => modalRef.current?.toggle()} />
      </TransparentModalView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
  fabShadow: {
    position: "absolute",
    bottom: theme.space.xl,
    right: theme.space.lg,
    borderRadius: theme.radius.full,
    boxShadow: theme.elevation.raised,
  },
  fab: {
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.space.xl,
  },
}));

export default QuizListScreen;
