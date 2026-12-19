import { createStackNavigator } from "@react-navigation/stack";
import { AuthStackParamList } from "./types";
import SignInScreen from "../screens/sign-in";
import { useUnistyles } from "react-native-unistyles";
import { AppHeader } from "@/src/navigation/components";
import SignUpScreen from "../screens/sign-up";

const Stack = createStackNavigator<AuthStackParamList>();

export default function AuthStackNavigator() {
  const { colors } = useUnistyles().theme;

  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: colors.onSurface,
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        options={{
          header: () => <AppHeader />,
        }}
        name={"SignIn"}
        component={SignInScreen}
      />
      <Stack.Screen
        name={"SignUp"}
        component={SignUpScreen}
        options={{
          headerTitle: "Sign up",
        }}
      />
    </Stack.Navigator>
  );
}
