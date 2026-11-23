import { PressableScale, ThemedText } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

export type ReviewFilterValue = "all" | "incorrect";

type ReviewFilterProps = {
  value: ReviewFilterValue;
  onChange: (value: ReviewFilterValue) => void;
  total: number;
  incorrect: number;
};

function ReviewFilter({ value, onChange, total, incorrect }: ReviewFilterProps) {

  const { theme } = useUnistyles()

  return (
    <View style={[styles.track, { backgroundColor: theme.colors.surface }]}>
      <Segment
        label={`All (${total})`}
        selected={value === "all"}
        onPress={() => onChange("all")}
      />
      <Segment
        label={`Incorrect (${incorrect})`}
        selected={value === "incorrect"}
        onPress={() => onChange("incorrect")}
      />
    </View>
  )
}

const Segment = ({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) => {

  const { theme } = useUnistyles()

  return (
    <PressableScale
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      clip={false}
      feedback="row"
      haptic="selection"
      onPress={onPress}
      overlayRadius={theme.radius.full}
      style={[
        styles.segment,
        selected && {
          backgroundColor: theme.colors.raised,
          boxShadow: theme.elevation.card,
        },
      ]}
    >
      <ThemedText
        variant="subhead"
        tone={selected ? "primary" : "secondary"}
        style={styles.label}
      >
        {label}
      </ThemedText>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  track: {
    flexDirection: "row",
    padding: theme.space.xs,
    borderRadius: theme.radius.full,
  },
  segment: {
    flex: 1,
    minHeight: theme.size.control.sm,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: theme.radius.full,
  },
  label: {
    fontWeight: "600",
  },
}))

export default ReviewFilter
