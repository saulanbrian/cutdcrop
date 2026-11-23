import { PressableScale } from "@/src/components/ui";
import { StyleProp, ViewStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import QuizOptionBase from "../QuizForm/QuizOptionBase";

export type QuizOptionProps = {
  label: string;
  icon?: "check" | "cross";
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

function QuizOption({
  label,
  icon,
  onPress,
  disabled,
  style,
}: QuizOptionProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      feedback="row"
      haptic="selection"
      onPress={onPress}
      style={[styles.pressable, style]}
    >
      <QuizOptionBase label={label} icon={icon} state="idle" />
    </PressableScale>
  );
}

const styles = StyleSheet.create((theme) => ({
  pressable: {
    borderRadius: theme.radius.md,
  },
}));

export default QuizOption;
export { default as QuizOptionBase } from "../QuizForm/QuizOptionBase";
export type {
  QuizOptionBaseProps,
  QuizOptionState,
} from "../QuizForm/QuizOptionBase";
