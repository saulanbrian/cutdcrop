import { ThemedText } from "@/src/components/ui";
import { useQuizSound } from "@/src/screens/quiz/quiz-play-screen/sound-provider";
import { useFocusEffect } from "@react-navigation/native";
import { PropsWithChildren, useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type CountdownProps = PropsWithChildren<{
  onCountdownEnd?: () => void;
}>;

function Countdown({ onCountdownEnd, children }: CountdownProps) {
  const { countdownTick } = useQuizSound();
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count === 0) {
      onCountdownEnd?.();
      return;
    }

    countdownTick.play();
    const id = setTimeout(() => setCount((count) => count - 1), 1000);

    return () => clearTimeout(id);
  }, [count, countdownTick, onCountdownEnd]);

  useFocusEffect(
    useCallback(() => {
      setCount(3);
    }, []),
  );

  return (
    <View style={styles.container}>
      {count > 0 ? (
        <View style={styles.center}>
          <ThemedText variant="hero" tone="brand">
            {count}
          </ThemedText>
        </View>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Countdown;
