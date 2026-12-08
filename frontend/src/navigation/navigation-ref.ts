import { createNavigationContainerRef } from "@react-navigation/native";
import { AppStackParamList } from "./types";

export const navigationRef = createNavigationContainerRef<AppStackParamList>()

export const globalNavigate = <T extends keyof AppStackParamList>(
  name: T,
  params?: AppStackParamList[T]
) => {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name as any, params as any)
  }
}
