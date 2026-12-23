import { MaterialIcons } from "@expo/vector-icons";
import { QuizListItem } from "@/src/api/types/quiz";
import { ThemedText } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import Svg, { Circle } from "react-native-svg";

type ScoreContainerProps = Pick<QuizListItem, "score" | "questionCount">;

export const ScoreContainer = ({ score, questionCount }: ScoreContainerProps) => {
  const { theme } = useUnistyles();

  if (questionCount === 0) return null;

  const size = theme.size.ring;
  const center = size / 2;

  if (score === null) {
    return (
      <View
        style={styles.playRing}
        accessibilityLabel="Quiz not started"
        accessible
      >
        <MaterialIcons
          name="play-arrow"
          size={theme.size.icon.lg}
          color={theme.colors.primary}
        />
      </View>
    );
  }

  const radius = size / 2 - theme.size.ringInset;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(score / questionCount, 1);

  const questionLabel = questionCount === 1 ? "question" : "questions";

  return (
    <View
      style={styles.ring}
      accessibilityLabel={`${score} of ${questionCount} ${questionLabel} completed`}
      accessible
    >
      {/* Decorative: the text inside already states the score. */}
      <View
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={StyleSheet.absoluteFill}
      >
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={theme.colors.surfaceContainerHigh}
            strokeWidth={theme.size.ringStroke}
            fill="none"
          />
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={theme.colors.primary}
            strokeWidth={theme.size.ringStroke}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - ratio)}
            transform={`rotate(-90 ${center} ${center})`}
          />
        </Svg>
      </View>
      <ThemedText variant="monoMd">
        {`${score}/${questionCount}`}
      </ThemedText>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  ring: {
    width: theme.size.ring,
    height: theme.size.ring,
    alignItems: "center",
    justifyContent: "center",
  },
  playRing: {
    width: theme.size.ring,
    height: theme.size.ring,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surfaceContainerLow,
    borderWidth: theme.border.outline,
    borderColor: theme.colors.outlineVariant,
    alignItems: "center",
    justifyContent: "center",
  },
}));
