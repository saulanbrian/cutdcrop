import { FlashList, type FlashListProps } from "@shopify/flash-list";
import { QuizListItem } from "@/src/api/types/quiz";
import { PressableScale } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import QuizCard from "./QuizCard";

type QuizListProps = Pick<
  FlashListProps<QuizListItem>,
  | "data"
  | "onRefresh"
  | "refreshing"
  | "onEndReached"
  | "onLayout"
  | "ListHeaderComponent"
  | "ListEmptyComponent"
  | "ListFooterComponent"
> & {
  onPressQuiz?: (quiz: QuizListItem) => void;
};

function QuizList({ data, onPressQuiz, ...flashListProps }: QuizListProps) {
  const { theme } = useUnistyles();

  return (
    <FlashList
      {...flashListProps}
      data={data}
      extraData={data}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={theme.size.quizRowEstimate}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <PressableScale
          accessibilityRole="button"
          clip={false}
          disabled={!onPressQuiz}
          feedback="row"
          haptic="selection"
          onPress={() => onPressQuiz?.(item)}
          overlayRadius={theme.radius.card}
        >
          <QuizCard {...item} />
        </PressableScale>
      )}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  listContent: {
    paddingHorizontal: theme.space.page,
    paddingTop: theme.space.page,
    paddingBottom: theme.space.lg,
  },
  separator: {
    height: theme.space.lg,
  },
}));

export default QuizList;
