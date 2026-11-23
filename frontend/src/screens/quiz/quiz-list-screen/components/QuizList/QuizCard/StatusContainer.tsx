import { StyleSheet } from "react-native-unistyles"
import { StatusBadge } from "@/src/components/ui"
import { useQuiz } from "@/src/context/quiz/QuizContext"

// Status → badge tone/copy. `as const` keeps the tones literal so they satisfy
// StatusBadgeTone without a type-only import.
const statusStyles = {
  pending: { tone: "warning", label: "Generating quiz" },
  success: { tone: "success", label: "Ready" },
  error: { tone: "danger", label: "Generation failed" },
} as const

export const StatusContainer = () => {

  const { status } = useQuiz()
  const { tone, label } = statusStyles[status]

  // The badge defaults to alignSelf flex-start so it doesn't stretch in column
  // layouts; this row needs it centered against the meta line instead.
  return <StatusBadge tone={tone} label={label} style={styles.badge} />
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "center",
  },
})
