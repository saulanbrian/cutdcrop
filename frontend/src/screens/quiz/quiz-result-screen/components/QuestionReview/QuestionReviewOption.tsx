import { QuestionWithOptions } from "@/src/api/types/quiz";
import { ThemedText } from "@/src/components/ui";
import { Entypo } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type QuestionReviewOptionProps = {
  option: QuestionWithOptions["options"][number];
  trueOrFalse: boolean;
  picked: boolean;
};

type ReviewState = "correct" | "wrong" | "muted";

function QuestionReviewOption({
  option,
  trueOrFalse,
  picked,
}: QuestionReviewOptionProps) {
  const state: ReviewState = option.is_correct
    ? "correct"
    : picked
      ? "wrong"
      : "muted";
  optionStyles.useVariants({ state });

  const marker = trueOrFalse
    ? option.value === "true"
      ? "check"
      : "cross"
    : option.is_correct
      ? "check"
      : picked
        ? "cross"
        : undefined;
  const label =
    trueOrFalse && option.value.length > 0
      ? option.value.charAt(0).toUpperCase() + option.value.slice(1)
      : option.value;

  return (
    <View style={optionStyles.option}>
      <View style={optionStyles.row}>
        <ThemedText style={optionStyles.label}>{label}</ThemedText>
        {marker && (
          <Entypo name={marker} style={[optionStyles.icon, optionStyles.marker]} />
        )}
      </View>
      {picked && (
        <ThemedText variant="caption" style={optionStyles.caption}>
          Your answer
        </ThemedText>
      )}
    </View>
  );
}

const optionStyles = StyleSheet.create((theme) => ({
  option: {
    borderRadius: theme.radius.md,
    borderWidth: theme.border.hairline,
    gap: theme.space.xxs,
    justifyContent: "center",
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    variants: {
      state: {
        correct: {
          backgroundColor: theme.colors.successWash,
          borderColor: theme.colors.success,
        },
        wrong: {
          backgroundColor: theme.colors.dangerWash,
          borderColor: theme.colors.danger,
        },
        muted: {
          backgroundColor: "transparent",
          borderColor: theme.colors.border,
        },
      },
    },
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: theme.space.sm,
  },
  label: {
    flexShrink: 1,
    variants: {
      state: {
        correct: { color: theme.colors.textPrimary },
        wrong: { color: theme.colors.textPrimary },
        muted: { color: theme.colors.textSecondary },
      },
    },
  },
  icon: {
    fontSize: theme.size.icon.md,
    variants: {
      state: {
        correct: { color: theme.colors.success },
        wrong: { color: theme.colors.danger },
        muted: { color: theme.colors.textTertiary },
      },
    },
  },
  marker: {
    marginLeft: "auto",
  },
  caption: {
    variants: {
      state: {
        correct: { color: theme.colors.success },
        wrong: { color: theme.colors.danger },
        muted: { color: theme.colors.textTertiary },
      },
    },
  },
}));

export default QuestionReviewOption;
