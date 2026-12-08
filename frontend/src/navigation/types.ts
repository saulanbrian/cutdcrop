import { NavigatorScreenParams } from "@react-navigation/native"
import { SummaryStackParamList } from "./summary/types"
import { QuizStackParamList } from "./quiz/types";

export type MainTabParamList = {
  Summary: NavigatorScreenParams<SummaryStackParamList>;
  Quiz: NavigatorScreenParams<QuizStackParamList>;
}

export type AppStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  Profile: undefined;
}
