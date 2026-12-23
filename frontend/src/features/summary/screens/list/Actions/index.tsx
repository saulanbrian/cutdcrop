import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { Summary } from "@/src/api/types/summary";
import OpenButton from "./OpenButton";
import RetryButton from "./RetryButton";
import ViewPdfButton from "./ViewPdfButton";
import DeleteButton from "./DeleteButton";

type ActionsProps = {
  summary: Summary;
  onDismiss: () => void;
};

function Actions({ summary, onDismiss }: ActionsProps) {
  return (
    <View style={styles.row}>
      {summary.status === "success" ? (
        <>
          <OpenButton summary={summary} onDismiss={onDismiss} />
          <ViewPdfButton summary={summary} onDismiss={onDismiss} />
        </>
      ) : (
        <RetryButton summary={summary} onDismiss={onDismiss} />
      )}
      <DeleteButton summary={summary} onDismiss={onDismiss} />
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

export default Actions;
