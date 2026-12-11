import { Summary } from "@/src/api/types/summary";
import {
  ThemedScreen,
  TransparentModalView,
  TransparentModalViewRef,
} from "@/src/components/ui";
import { QuizNavigationProp } from "@/src/navigation/quiz/types";
import { useNavigation } from "@react-navigation/native";
import { useCallback, useRef, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import GenerateQuizButton from "./components/GenerateQuizButton";
import QuizCreationForm from "./components/QuizCreationForm";
import SummaryPicker from "./components/SummaryPicker";

function QuizCreationScreen() {
  const navigation = useNavigation<QuizNavigationProp>();
  const { theme } = useUnistyles();
  const { bottom } = useSafeAreaInsets();

  const [selectedSummary, setSelectedSummary] = useState<Summary>();
  const pickerRef = useRef<TransparentModalViewRef>(null);

  const handlePickSummary = useCallback((summary: Summary) => {
    setSelectedSummary(summary);
    pickerRef.current?.toggle();
  }, []);

  const handleCreated = useCallback(() => {
    navigation.replace("CreationSuccess");
  }, [navigation]);

  return (
    <ThemedScreen style={styles.screen}>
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
      <View style={[styles.footer, { paddingBottom: bottom + theme.space.md }]}>
        <GenerateQuizButton
          summary={selectedSummary}
          onCreated={handleCreated}
        />
      </View>
      <TransparentModalView ref={pickerRef}>
        <SummaryPicker onPickSummary={handlePickSummary} />
      </TransparentModalView>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    paddingHorizontal: 0,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xl,
  },
  footer: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    borderTopWidth: theme.border.hairline,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.canvas,
  },
}));

export default QuizCreationScreen;
