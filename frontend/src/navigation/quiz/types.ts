import { NativeStackNavigationProp } from "@react-navigation/native-stack"

export type QuizStackParamList = {
  QuizList: { select?: string };
  QuizCreation: undefined;
  CreationSuccess: undefined;
  QuizPlayScreen: { id: string };
  QuizResult: { id: string };
}

export type QuizNavigationProp = NativeStackNavigationProp<QuizStackParamList>
