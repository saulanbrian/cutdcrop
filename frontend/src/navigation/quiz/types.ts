import { NativeStackNavigationProp } from "@react-navigation/native-stack"

export type QuizStackParamList = {
  QuizList: { select?: string };
  QuizPlayScreen: { id: string };
  QuizResult: { id: string };
}

export type QuizNavigationProp = NativeStackNavigationProp<QuizStackParamList>
