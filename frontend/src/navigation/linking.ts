import { LinkingOptions } from "@react-navigation/native";
import { AppStackParamList } from "./types";
import * as Linking from 'expo-linking'

export const linking: LinkingOptions<AppStackParamList> = {
  prefixes: [
    Linking.createURL('/'),
    "cutdcrop"
  ],
  config: {
    screens: {
      Main: {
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
      },
      Profile: {
        screens: {
          Account: "",
        },
      }
    }
  }
}
