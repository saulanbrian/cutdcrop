import { LinkingOptions } from "@react-navigation/native";
import { RootNavigatorParamList } from "./types";
import * as Linking from 'expo-linking'

export const linking: LinkingOptions<RootNavigatorParamList> = {
  prefixes: [
    Linking.createURL('/'),
    "cutdcrop"
  ],
  config: {
    screens: {
      Summary: {
        screens: {
          SummaryList: "",
          SummaryDetail: "summary/:id",
          SummaryCreation: "summarize",
          SummaryPdfView: "summary/pdf-preview/:summaryId"
        }
      },
      Quiz: {
        screens: {
          QuizList: "quiz",
          QuizPlayScreen: "quiz/play/:id",
          QuizResult: "quiz/result/:id"
        }
      }
    }
  }
}
