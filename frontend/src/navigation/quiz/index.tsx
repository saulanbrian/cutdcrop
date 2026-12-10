import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QuizStackParamList } from "./types";
import QuizListScreen from "@/src/screens/quiz/quiz-list-screen";
import QuizPlayScreen from "@/src/screens/quiz/quiz-play-screen";
import QuizSoundContextProvider from "@/src/context/quiz/QuizSoundProvider";
import QuizResultScreen from "@/src/screens/quiz/quiz-result-screen";
import { MainHeader } from "@/src/components/navigation";
import { useUnistyles } from "react-native-unistyles";
import { useQuizRealtimeSync } from "@/src/api/cache/quiz";

const Stack = createNativeStackNavigator<QuizStackParamList>();

export default function QuizStackNavigator() {
  useQuizRealtimeSync()
  const { theme } = useUnistyles();

  return (
    <QuizSoundContextProvider>
      <Stack.Navigator
        screenOptions={{
          animation: "ios_from_right",
          headerStyle: {
            backgroundColor: theme.colors.header,
          },
          headerTintColor: theme.colors.textPrimary,
          headerTitleStyle: {
            ...theme.type.headline,
            color: theme.colors.textPrimary,
          },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: "minimal",
        }}
      >
        <Stack.Screen
          name={"QuizList"}
          component={QuizListScreen}
          options={{
            header: () => <MainHeader />,
          }}
        />
        <Stack.Screen
          name={"QuizPlayScreen"}
          component={QuizPlayScreen}
          options={{ title: "Quiz" }}
        />
        <Stack.Screen
          name={"QuizResult"}
          component={QuizResultScreen}
          options={{ title: "Results" }}
        />
      </Stack.Navigator>
    </QuizSoundContextProvider>
  );
}
