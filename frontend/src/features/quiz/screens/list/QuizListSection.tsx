import { mapInfiniteDataResult } from "@/src/api/cache/infinite-data";
import { useGetInfiniteQuiz } from "@/src/api/queries/quiz";
import { QuizListItem } from "@/src/api/types/quiz";
import {
  EmptyQueryScreen,
  FilterChipOption,
  ListHeader,
  ThemedText,
} from "@/src/components/ui";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import QuizList from "./QuizList";

type QuizFilter = "all" | "generating" | "completed" | "attention";

const EMPTY_COPY: Record<Exclude<QuizFilter, "all" | "completed">, string> = {
  generating: "No quizzes are generating.",
  attention: "No failed quizzes.",
};

function isCompleted(quiz: QuizListItem) {
  return (
    quiz.status === "success" &&
    quiz.questionCount > 0 &&
    quiz.score === quiz.questionCount
  );
}

const QUIZ_FILTER_MATCHERS: Record<QuizFilter, (quiz: QuizListItem) => boolean> =
  {
    all: () => true,
    generating: (quiz) => quiz.status === "pending",
    completed: isCompleted,
    attention: (quiz) => quiz.status === "error",
  };

function filterQuizzes(quizzes: QuizListItem[], filter: QuizFilter) {
  return quizzes.filter(QUIZ_FILTER_MATCHERS[filter]);
}

type QuizListSectionProps = {
  onPressQuiz: (quiz: QuizListItem) => void;
};

function QuizListSection({ onPressQuiz }: QuizListSectionProps) {
  const { theme } = useUnistyles();
  const { data, refetch, isRefetching } = useGetInfiniteQuiz();

  const [height, setHeight] = useState(0);
  const [filter, setFilter] = useState<QuizFilter>("all");

  const quizzes = useMemo(() => mapInfiniteDataResult(data), [data]);

  const chips: FilterChipOption<QuizFilter>[] = useMemo(
    () => [
      { key: "all", label: "All", count: quizzes.length },
      {
        key: "generating",
        label: "Generating",
        count: filterQuizzes(quizzes, "generating").length,
      },
      {
        key: "completed",
        label: "Completed",
        count: filterQuizzes(quizzes, "completed").length,
      },
      {
        key: "attention",
        label: "Needs attention",
        count: filterQuizzes(quizzes, "attention").length,
      },
    ],
    [quizzes],
  );

  const filtered = useMemo(
    () => filterQuizzes(quizzes, filter),
    [filter, quizzes],
  );

  return (
    <QuizList
      data={filtered}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
      onRefresh={refetch}
      refreshing={isRefetching}
      ListHeaderComponent={
        <ListHeader
          title="Quizzes"
          meta={`${quizzes.length} ${quizzes.length === 1 ? "set" : "sets"}`}
          chips={chips}
          filter={filter}
          onFilterChange={setFilter}
        />
      }
      ListEmptyComponent={
        quizzes.length === 0 ? (
          <EmptyQueryScreen
            queryName={"quiz"}
            style={{
              height: Math.max(
                height - theme.size.emptyList.offset,
                theme.size.emptyList.minHeight,
              ),
            }}
          >
            <EmptyQueryScreen.Message />
          </EmptyQueryScreen>
        ) : filter === "completed" ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name="checkmark-circle-outline"
              size={theme.size.icon.xl}
              color={theme.colors.onSurfaceVariant}
            />
            <ThemedText variant="titleMd">No completed quizzes yet</ThemedText>
            <ThemedText
              variant="bodySm"
              tone="secondary"
              style={styles.emptyCardText}
            >
              Finish a quiz to see it here.
            </ThemedText>
          </View>
        ) : filter !== "all" ? (
          <ThemedText variant="bodyMd" tone="secondary" style={styles.emptyText}>
            {EMPTY_COPY[filter]}
          </ThemedText>
        ) : null
      }
      onPressQuiz={onPressQuiz}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  emptyText: {
    textAlign: "center",
    paddingVertical: theme.space.xxl,
  },
  emptyCard: {
    alignItems: "center",
    gap: theme.space.sm,
    padding: theme.space.xl,
    borderRadius: theme.radius.sm,
    borderWidth: theme.border.outline,
    borderColor: theme.colors.outlineVariant,
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  emptyCardText: {
    textAlign: "center",
  },
}));

export default QuizListSection;
