import { useGetQuiz } from "@/src/api/queries/quiz";
import {
  ExitConfirmationModal,
  LoadingScreen,
  ThemedAlert,
  ThemedScreen,
} from "@/src/components/ui";
import { useDrawer } from "@/src/context/DrawerContext";
import { useQuizSound } from "@/src/context/quiz/QuizSoundProvider";
import { QuizStackParamList } from "@/src/navigation/quiz/types";
import { RouteProp, useFocusEffect, useRoute } from "@react-navigation/native";
import { Suspense, useCallback, useEffect } from "react";
import { ScrollView } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import Countdown from "./components/Countdown";
import QuizFinishView from "./components/QuizFinishView";
import QuizForm from "./components/QuizForm";
import { useQuizSubmission } from "./hooks/use-quiz-submission";
import { useQuizTracking } from "./hooks/use-quiz-tracking";

type QuizPlayScreenRouteProp = RouteProp<QuizStackParamList, "QuizPlayScreen">;

function QuizPlayScreen() {
  const { setOptions } = useDrawer();
  const {
    params: { id },
  } = useRoute<QuizPlayScreenRouteProp>();

  useEffect(() => {
    setOptions({
      swipeEnabled: false,
    });

    return () => {
      setOptions({
        swipeEnabled: true,
      });
    };
  }, [setOptions]);

  return (
    <Suspense fallback={<LoadingScreen />}>
      <Content id={id} />
    </Suspense>
  );
}

const Content = ({ id }: { id: string }) => {
  const { data } = useGetQuiz(id);
  const { quizBackgroundMusic } = useQuizSound();
  const {
    question,
    index,
    totalQuestions,
    optionIds,
    score,
    isFinished,
    pick,
    reset: resetTracking,
  } = useQuizTracking(data.questions);
  const {
    submitStatus,
    submitError,
    retry,
    dismiss,
    reset: resetSubmission,
  } = useQuizSubmission({
    quizId: id,
    optionIds,
    score,
    isFinished,
  });
  const onCountdownEnd = useCallback(() => {
    quizBackgroundMusic.play();
  }, [quizBackgroundMusic]);

  useFocusEffect(
    useCallback(() => {
      resetTracking();
      resetSubmission();
    }, [resetTracking, resetSubmission]),
  );

  if (isFinished) {
    return (
      <>
        <QuizFinishView
          score={score}
          numberOfQuestions={totalQuestions}
          id={id}
          isSaving={submitStatus === "pending"}
        />
        {submitError && (
          <ThemedAlert
            title={"Couldn't save your result"}
            text={submitError.message}
            visible
            primaryAction={{
              title: "Retry",
              onDispatch: retry,
            }}
            secondaryAction={{
              title: "Dismiss",
              onDispatch: dismiss,
            }}
          />
        )}
      </>
    );
  }

  return (
    <ThemedScreen>
      <Countdown onCountdownEnd={onCountdownEnd}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <QuizForm
            question={question}
            index={index}
            total={totalQuestions}
            onPick={pick}
          />
        </ScrollView>
      </Countdown>
      <ExitConfirmationModal
        title={"Leave quiz?"}
        text={"Leaving this page will restart the quiz."}
      />
    </ThemedScreen>
  );
};

const styles = StyleSheet.create(theme => ({
  content: {
    paddingBottom: theme.space.xxxl,
  },
}));

export default QuizPlayScreen;
