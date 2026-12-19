import { NativeStackNavigationProp } from "@react-navigation/native-stack"

export type QuizStackParamList = {
  QuizList: undefined;
  QuizCreation: undefined;
  CreationSuccess: undefined;
  QuizPlayScreen: { id: string };
  QuizResult: { id: string };
}

export type QuizNavigationProp = NativeStackNavigationProp<QuizStackParamList>
