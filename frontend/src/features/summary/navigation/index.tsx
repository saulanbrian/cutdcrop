import SummaryDetailScreen from "../screens/detail";
import SummaryListScreen from "../screens/list";
import { SummaryStackParamList } from "./types";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SummaryCreationScreen from "../screens/creation";
import SummaryPdfView from "../screens/pdf-view";
import { MainHeader } from "@/src/navigation/components";
import { CreationSuccessScreen } from "@/src/components/ui";
import { useUnistyles } from "react-native-unistyles";

const Stack = createNativeStackNavigator<SummaryStackParamList>();

export default function SummaryStackNavigator() {
  const { theme } = useUnistyles();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: "ios_from_right",
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.onSurface,
        headerTitleStyle: {
          ...theme.type.headline,
          color: theme.colors.onSurface,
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
        name={"CreationSuccess"}
        options={{ headerShown: false }}
      >
        {({ navigation }) => (
          <CreationSuccessScreen
            kind="summary"
            onDone={() => navigation.popTo("SummaryList")}
          />
        )}
      </Stack.Screen>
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
