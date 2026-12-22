import { QuestionWithOptions } from "@/src/api/types/quiz";
import { ThemedText } from "@/src/components/ui";
import { Entypo } from "@expo/vector-icons";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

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
  const { theme } = useUnistyles();
  const state: ReviewState = option.is_correct
    ? "correct"
    : picked
      ? "wrong"
      : "muted";
  const variantStyles = optionStyles.useVariants({ state });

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
    <View style={variantStyles.option}>
      <View style={optionStyles.row}>
        <ThemedText style={variantStyles.label}>{label}</ThemedText>
        {marker && (
          <Entypo
            name={marker}
            size={theme.size.icon.md}
            style={[variantStyles.icon, optionStyles.marker]}
          />
        )}
      </View>
      {picked && (
        <ThemedText variant="caption" style={variantStyles.caption}>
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
          backgroundColor: theme.colors.successContainer,
          borderColor: theme.colors.success,
        },
        wrong: {
          backgroundColor: theme.colors.errorContainer,
          borderColor: theme.colors.error,
        },
        muted: {
          backgroundColor: "transparent",
          borderColor: theme.colors.outlineVariant,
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
        correct: { color: theme.colors.onSurface },
        wrong: { color: theme.colors.onSurface },
        muted: { color: theme.colors.onSurfaceVariant },
      },
    },
  },
  icon: {
    variants: {
      state: {
        correct: { color: theme.colors.success },
        wrong: { color: theme.colors.error },
        muted: { color: theme.colors.outline },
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
        wrong: { color: theme.colors.error },
        muted: { color: theme.colors.outline },
      },
    },
  },
}));

export default QuestionReviewOption;
