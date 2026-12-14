import { useGetInfiniteQuiz } from "@/src/api/queries/quiz";
import { mapInfiniteDataResult } from "@/src/api/cache/infinite-data";
import { QuizListItem } from "@/src/api/types/quiz";
import { EmptyQueryScreen, PressableScale } from "@/src/components/ui";
import { FlashList } from "@shopify/flash-list";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import QuizCard from "./QuizCard";

type QuizListProps = {
  onPressQuiz?: (quiz: QuizListItem) => void;
};

function QuizList({ onPressQuiz }: QuizListProps) {
  const { theme } = useUnistyles();
  const { data, refetch, isRefetching } = useGetInfiniteQuiz();

  const [height, setHeight] = useState(0);

  const quizzes = useMemo(() => {
    return mapInfiniteDataResult(data);
  }, [data]);

  return (
    <FlashList
      data={quizzes}
      keyExtractor={(item) => item.id}
      onRefresh={refetch}
      refreshing={isRefetching}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <PressableScale
          accessibilityRole="button"
          clip={false}
          disabled={!onPressQuiz}
          feedback="row"
          haptic="selection"
          onPress={() => onPressQuiz?.(item)}
          overlayRadius={theme.radius.lg}
        >
          <QuizCard {...item} />
        </PressableScale>
      )}
      estimatedItemSize={96}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={styles.listContent}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
      ListEmptyComponent={<EmptyComponent height={height} />}
    />
  );
}

const EmptyComponent = ({ height }: { height: number }) => {
  return (
    <EmptyQueryScreen queryName={"quiz"} style={{ height }}>
      <EmptyQueryScreen.Message />
    </EmptyQueryScreen>
  );
};

const styles = StyleSheet.create((theme) => ({
  listContent: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
    paddingBottom: theme.space.lg,
  },
  separator: {
    height: theme.space.md,
  },
}));

export default QuizList;
