import { FlashList, type FlashListProps } from "@shopify/flash-list";
import { QuizListItem } from "@/src/api/types/quiz";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import Card from "./Card";

type ListProps = Pick<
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

function List({ data, onPressQuiz, ...flashListProps }: ListProps) {
  return (
    <FlashList
      {...flashListProps}
      data={data}
      extraData={data}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <Card
          {...item}
          onPress={onPressQuiz ? () => onPressQuiz(item) : undefined}
        />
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

export default List;
