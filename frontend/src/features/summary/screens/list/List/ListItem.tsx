import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";
import { StyleSheet } from "react-native-unistyles";
import { Summary } from "@/src/api/types/summary";
import { ThemedText } from "@/src/components/ui";
import { useReduceMotion } from "@/src/components/ui/use-reduce-motion";
import { easing, motion } from "@/src/theme";
import SummaryBase from "../../../components/SummaryBase";
import Actions from "../Actions";

const SUMMARY_EXPANSION_LAYOUT = LinearTransition.duration(motion.base).easing(
  Easing.bezier(0.2, 0, 0, 1),
);
const SUMMARY_EXPANSION_FADE_IN = FadeIn.duration(motion.fade).easing(
  Easing.bezier(...easing.out),
);
const SUMMARY_EXPANSION_FADE_OUT = FadeOut.duration(motion.fade).easing(
  Easing.bezier(...easing.out),
);

type ListItemProps = {
  summary: Summary;
  last: boolean;
  expanded: boolean;
  onToggle: () => void;
};

function getTakeaway(summary: Summary) {
  const paragraph = summary.content
    ?.replace(/^\s*#{1,6}\s.*$/gm, "")
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .find(
      (block) =>
        block.length > 0 && block !== "---" && !block.startsWith("#"),
    );
  const text = (paragraph ?? summary.description ?? "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/[>*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const limit = 180;

  return text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text;
}

function ListItem({
  summary,
  last,
  expanded,
  onToggle,
}: ListItemProps) {
  const reduceMotion = useReduceMotion();
  const isPending = summary.status === "pending";
  const isError = summary.status === "error";
  const takeaway = summary.status === "success" ? getTakeaway(summary) : "";

  return (
    <Animated.View
      layout={reduceMotion ? undefined : SUMMARY_EXPANSION_LAYOUT}
      style={[
        styles.item,
        isError && styles.failedContainer,
        last && styles.lastItem,
      ]}
    >
      {isPending ? (
        <SummaryBase summary={summary} />
      ) : (
        <SummaryBase
          summary={summary}
          expanded={expanded}
          onPress={onToggle}
          rowStyle={isError ? styles.failedRow : undefined}
        />
      )}
      {expanded && !isPending && (
        <Animated.View
          entering={reduceMotion ? undefined : SUMMARY_EXPANSION_FADE_IN}
          exiting={reduceMotion ? undefined : SUMMARY_EXPANSION_FADE_OUT}
          style={styles.expanded}
        >
          {takeaway !== "" && (
            <ThemedText variant="bodySm" style={styles.takeaway}>
              {takeaway}
            </ThemedText>
          )}
          <Actions summary={summary} onDismiss={onToggle} />
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create((theme) => ({
  item: {
    borderBottomWidth: theme.border.hairline,
    borderBottomColor: theme.colors.outlineVariant,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  failedContainer: {
    backgroundColor: theme.colors.errorContainerSoft,
    borderBottomWidth: 0,
    borderRadius: theme.radius.card,
    overflow: "hidden",
    marginBottom: theme.space.lg,
  },
  failedRow: {
    paddingTop: theme.space.lg,
    paddingBottom: theme.space.lg,
    paddingLeft: theme.space.lg,
    paddingRight: theme.space.lg,
  },
  expanded: {
    paddingLeft: theme.size.cardIcon + theme.space.sm,
    paddingRight: theme.space.lg,
    paddingTop: theme.space.lg,
    paddingBottom: theme.space.lg,
    gap: theme.space.sm,
  },
  takeaway: {
    backgroundColor: theme.colors.surfaceContainerLow,
    borderRadius: theme.radius.tile,
    padding: theme.space.sm,
  },
}));

export default ListItem;
