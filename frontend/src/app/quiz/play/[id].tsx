import Screen, { QuizSoundProvider } from "@/src/features/quiz/screens/play";
import { ScreenBoundary } from "@/src/components/ui";

export default function QuizPlayRoute() {
  return (
    <ScreenBoundary>
      <QuizSoundProvider>
        <Screen />
      </QuizSoundProvider>
    </ScreenBoundary>
  );
}
