import { CreationSuccessScreen, ScreenBoundary } from "@/src/components/ui";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function CreationSuccessRoute() {
  const { kind } = useLocalSearchParams<{ kind: "summary" | "quiz" }>();
  const router = useRouter();
  const isQuiz = kind === "quiz";

  return (
    <ScreenBoundary>
      <CreationSuccessScreen
        kind={isQuiz ? "quiz" : "summary"}
        onDone={() => router.dismissTo(isQuiz ? "/quiz" : "/summary")}
      />
    </ScreenBoundary>
  );
}
