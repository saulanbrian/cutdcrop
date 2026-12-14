import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { QuizListItem } from "@/src/api/types/quiz";
import PlayButton from "./PlayButton";
import AttachmentButton from "./AttachmentButton";
import DeleteButton from "./DeleteButton";

type QuizActionsProps = {
  quiz: QuizListItem;
  onDismiss: () => void;
};

function QuizActions({ quiz, onDismiss }: QuizActionsProps) {
  return (
    <View style={styles.row}>
      <PlayButton quiz={quiz} onDismiss={onDismiss} />
      <AttachmentButton quiz={quiz} onDismiss={onDismiss} />
      <DeleteButton quiz={quiz} onDismiss={onDismiss} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: theme.space.sm,
  },
}));

export default QuizActions;
