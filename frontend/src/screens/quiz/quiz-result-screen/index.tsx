import { useGetLatestResponse, useGetQuiz } from "@/src/api/queries/quiz";
import { LoadingScreen, ThemedScreen, ThemedText } from "@/src/components/ui";
import { QuizStackParamList } from "@/src/navigation/quiz/types";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Suspense, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import QuestionReview from "./components/QuestionReview";
import ReviewFilter, { ReviewFilterValue } from "./components/ReviewFilter";
import ResultSummary from "./components/ResultSummary";

type QuizResultRouteProp = RouteProp<QuizStackParamList, 'QuizResult'>

function QuizResultScreen() {

  const { params: { id } } = useRoute<QuizResultRouteProp>()

  return (
    <ThemedScreen style={styles.screen}>
      <Suspense fallback={<LoadingScreen />}>
        <Content id={id} />
      </Suspense>
    </ThemedScreen>
  )
}

const Content = ({ id }: { id: string }) => {

  const { data: quiz } = useGetQuiz(id)
  const { data: response } = useGetLatestResponse(id)
  const [filter, setFilter] = useState<ReviewFilterValue>("all")

  const review = useMemo(() => {
    const answeredOptionIds = new Set(
      response?.answers.map((answer) => answer.option_id) ?? []
    )
    return quiz.questions.map((question) => {
      const pickedOption = question.options.find(
        (option) => answeredOptionIds.has(option.id)
      )
      return {
        question,
        pickedOptionId: pickedOption?.id,
        isCorrect: pickedOption?.is_correct ?? false,
      }
    })
  }, [quiz.questions, response])

  if (!response) return <NotFound />

  const total = review.length
  const correct = review.filter((item) => item.isCorrect).length
  const incorrect = total - correct
  const visible = filter === "incorrect"
    ? review.filter((item) => !item.isCorrect)
    : review
  const emptyMessage =
    filter === "incorrect"
      ? "No incorrect answers."
      : "No questions to review."

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <ResultSummary correct={correct} total={total} />
      <ReviewFilter
        value={filter}
        onChange={setFilter}
        total={total}
        incorrect={incorrect}
      />
      {visible.length === 0 ? (
        <ThemedText variant="subhead" tone="secondary" style={styles.empty}>
          {emptyMessage}
        </ThemedText>
      ) : (
        <View>
          {visible.map((item, i) => (
            <View key={item.question.id}>
              {i > 0 && <View style={styles.divider} />}
              <QuestionReview
                question={item.question}
                pickedOptionId={item.pickedOptionId}
                isCorrect={item.isCorrect}
              />
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  )
}

const NotFound = () => {

  return (
    <View style={styles.notFound}>
      <ThemedText variant="title2">
        No attempts yet
      </ThemedText>
      <ThemedText variant="subhead" tone="secondary" style={styles.notFoundHint}>
        Finish the quiz first to see your review.
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  screen: {
    paddingHorizontal: 0,
  },
  content: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.xxxl,
    gap: theme.space.lg,
  },
  divider: {
    height: theme.border.hairline,
    backgroundColor: theme.colors.border,
    marginVertical: theme.space.xl,
  },
  empty: {
    paddingVertical: theme.space.xl,
    textAlign: "center",
  },
  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.space.sm,
  },
  notFoundHint: {
    textAlign: "center",
  },
}))

export default QuizResultScreen
