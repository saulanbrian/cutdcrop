import SummaryDetailScreen from "@/src/screens/summary/summary-detail-screen";
import SummaryListScreen from "@/src/screens/summary/summary-list-screen";
import { SummaryStackParamList } from "./types";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SummaryCreationScreen from "@/src/screens/summary/summary-creation-screen";
import { Summary } from "@/src/api/types/summary";
import SummaryPdfView from "@/src/screens/summary/summary-pdf-view";
import { MainHeader } from "@/src/components/navigation";
import { useUnistyles } from "react-native-unistyles";
import { useRealtimeQuerySync } from "@/src/api/hooks/use-realtime-query-sync";

const Stack = createNativeStackNavigator<SummaryStackParamList>();

export default function SummaryStackNavigator() {
  useRealtimeQuerySync<Summary>({
    table: "summaries",
    queryKey: ["summaries"],
  })
  const { theme } = useUnistyles();

  return (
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
        name={"SummaryList"}
        component={SummaryListScreen}
        options={{ header: () => <MainHeader /> }}
      />
      <Stack.Screen
        name={"SummaryCreation"}
        component={SummaryCreationScreen}
        options={{ title: "New summary" }}
      />
      <Stack.Screen
        name={"SummaryDetail"}
        component={SummaryDetailScreen}
        options={{ title: "Summary" }}
      />
      <Stack.Screen
        name={"SummaryPdfView"}
        component={SummaryPdfView}
        options={{ title: "PDF" }}
      />
    </Stack.Navigator>
  );
}
