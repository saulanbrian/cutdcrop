import { NavigatorScreenParams } from "@react-navigation/native"
import { SummaryStackParamList } from "@/src/features/summary/navigation/types"
import { QuizStackParamList } from "@/src/features/quiz/navigation/types";
import { ProfileStackParamList } from "@/src/features/profile/navigation/types";

export type MainTabParamList = {
  Summary: NavigatorScreenParams<SummaryStackParamList>;
  Quiz: NavigatorScreenParams<QuizStackParamList>;
}

export type AppStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  Profile: NavigatorScreenParams<ProfileStackParamList>;
}
