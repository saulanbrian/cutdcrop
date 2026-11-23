import { useCallback } from "react";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { ThemedButton } from "@/src/components/ui";
import { QuizStackParamList } from "@/src/navigation/quiz/types";
import { useQuiz } from "@/src/context/quiz/QuizContext";

export const PlayButton = () => {

  const { theme } = useUnistyles()
  const { status, id } = useQuiz()
  const navigation = useNavigation<NavigationProp<QuizStackParamList>>()

  const handlePress = useCallback(() => {
    if (status === "success") {
      navigation.navigate("QuizPlayScreen", { id })
    }
  }, [id, navigation, status])

  return (
    <ThemedButton
      title="Start"
      size="sm"
      disabled={status !== "success"}
      onPress={handlePress}
      icon={
        <Ionicons
          name={"play"}
          color={theme.colors.onAccent}
          size={theme.size.icon.sm}
        />
      }
      style={styles.playButton}
    />
  )
}

const styles = StyleSheet.create(theme => ({
  playButton: {
    marginLeft: "auto",
    paddingHorizontal: theme.space.lg,
  },
}))
