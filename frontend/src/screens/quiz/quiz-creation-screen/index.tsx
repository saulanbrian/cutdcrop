import { Summary } from "@/src/api/types/summary";
import {
  FormFooter,
  ThemedScreen,
  ThemedView,
  TransparentModalView,
  TransparentModalViewRef,
} from "@/src/components/ui";
import { QuizNavigationProp } from "@/src/navigation/quiz/types";
import { useNavigation } from "@react-navigation/native";
import { Suspense, useCallback, useRef, useState } from "react";
import { ScrollView, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import GenerateQuizButton from "./components/GenerateQuizButton";
import QuizCreationForm from "./components/QuizCreationForm";
import SummaryList from "@/src/components/summary/SummaryList";

function QuizCreationScreen() {
  const navigation = useNavigation<QuizNavigationProp>();
  const { theme } = useUnistyles();
  const { bottom } = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const [selectedSummary, setSelectedSummary] = useState<Summary>();
  const pickerRef = useRef<TransparentModalViewRef>(null);

  const handlePickSummary = useCallback((summary: Summary) => {
    setSelectedSummary(summary);
    pickerRef.current?.toggle();
  }, []);

  const handleCreated = useCallback(() => {
    navigation.replace("CreationSuccess");
  }, [navigation]);

  const footerHint = selectedSummary
    ? undefined
    : "Pick a summary to continue.";

  return (
    <ThemedScreen padded={false}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <QuizCreationForm
          selectedSummary={selectedSummary}
          onPickSummaryPress={() => pickerRef.current?.toggle()}
          onRemoveSummary={() => setSelectedSummary(undefined)}
        />
      </ScrollView>
      <FormFooter
        hint={footerHint}
        style={{ paddingBottom: bottom + theme.space.md }}
      >
        <GenerateQuizButton
          summary={selectedSummary}
          onCreated={handleCreated}
        />
      </FormFooter>
      <TransparentModalView ref={pickerRef}>
        <ThemedView
          level="raised"
          style={[
            styles.picker,
            { width: width * 0.8, height: height * 0.6 },
          ]}
        >
          <Suspense>
            <SummaryList
              onPressSummary={(summary: Summary) =>
                summary.quizId ? undefined : handlePickSummary(summary)
              }
              summaryStyle={(summary: Summary) => {
                return !!summary.quizId ? styles.disabledSummary : undefined;
              }}
              summaryPressable={(summary: Summary) => !summary.quizId}
            />
          </Suspense>
        </ThemedView>
      </TransparentModalView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  scroll: {
    flex: 1,
  },
  disabledSummary: {
    opacity: 0.4,
  },
  picker: {
    borderRadius: theme.radius.xl,
    borderCurve: "continuous",
    boxShadow: theme.elevation.overlay,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xl,
  },
}));

export default QuizCreationScreen;
