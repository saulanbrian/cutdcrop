import { Summary } from "@/src/api/types/summary";
import { FormFooter, ThemedScreen } from "@/src/components/ui";
import { QuizNavigationProp } from "@/src/navigation/quiz/types";
import { useNavigation } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import GenerateQuizButton from "./components/GenerateQuizButton";
import QuizCreationForm from "./components/QuizCreationForm";

function QuizCreationScreen() {
  const navigation = useNavigation<QuizNavigationProp>();
  const { theme } = useUnistyles();
  const { bottom } = useSafeAreaInsets();

  const [selectedSummary, setSelectedSummary] = useState<Summary>();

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
          onPickSummaryPress={() => undefined}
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
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xl,
  },
}));

export default QuizCreationScreen;
