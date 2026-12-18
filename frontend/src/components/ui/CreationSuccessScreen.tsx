import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import ThemedButton from "./ThemedButton";
import ThemedScreen from "./ThemedScreen";
import ThemedText from "./ThemedText";

type CreationKind = "summary" | "quiz";

type CreationSuccessScreenProps = {
  kind: CreationKind;
  onDone: () => void;
};

const COPY: Record<
  CreationKind,
  { title: string; message: string; action: string }
> = {
  summary: {
    title: "Summary created",
    message:
      "We are preparing your summary. It will appear in your list in a moment.",
    action: "Back to summaries",
  },
  quiz: {
    title: "Quiz created",
    message:
      "We are generating your questions. It will appear in your quiz list in a moment.",
    action: "Back to quizzes",
  },
};

/**
 * Full-screen end state for summary and quiz creation. The form it replaces
 * is gone, so the only way back is the list.
 */
function CreationSuccessScreen({ kind, onDone }: CreationSuccessScreenProps) {
  const { theme } = useUnistyles();
  const { bottom } = useSafeAreaInsets();
  const copy = COPY[kind];

  return (
    <ThemedScreen>
      <View style={styles.content}>
        <View style={styles.badge}>
          <Ionicons
            name="checkmark"
            size={theme.size.icon.xl}
            color={theme.colors.success}
          />
        </View>
        <ThemedText variant="title2" style={styles.title}>
          {copy.title}
        </ThemedText>
        <ThemedText
          variant="subhead"
          tone="secondary"
          style={styles.message}
        >
          {copy.message}
        </ThemedText>
      </View>
      <View style={[styles.footer, { paddingBottom: bottom + theme.space.md }]}>
        <ThemedButton title={copy.action} onPress={onDone} />
      </View>
    </ThemedScreen>
  );
}

const styles = StyleSheet.create((theme) => ({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space.md,
  },
  badge: {
    width: theme.size.control.lg,
    height: theme.size.control.lg,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.successContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    textAlign: "center",
  },
  message: {
    textAlign: "center",
  },
  footer: {
    paddingTop: theme.space.md,
  },
}));

export default CreationSuccessScreen;
