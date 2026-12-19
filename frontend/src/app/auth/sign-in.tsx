import Screen from "@/src/features/auth/screens/sign-in";
import { ScreenBoundary } from "@/src/components/ui";

export default function SignInRoute() {
  return (
    <ScreenBoundary>
      <Screen />
    </ScreenBoundary>
  );
}
