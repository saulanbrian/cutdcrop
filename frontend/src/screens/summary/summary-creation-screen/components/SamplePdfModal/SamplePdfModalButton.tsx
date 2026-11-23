import { getUserIdAsync } from "@/src/api/services/auth";
import { PressableScale, ThemedText, TransparentModalViewRef } from "@/src/components/ui";
import { supabase } from "@/supabase/client";
import { RefObject, useEffect, useState } from "react";
import { StyleSheet } from "react-native-unistyles";

type SamplePdfModalButtonProps = {
  modalRef: RefObject<TransparentModalViewRef | null>;
}

function SamplePdfModalButton({ modalRef }: SamplePdfModalButtonProps) {

  const [isLoading, setIsLoading] = useState(true)
  const [hasSummary, setHasSummary] = useState<boolean>()

  useEffect(() => {
    (async () => {
      try {
        const userId = await getUserIdAsync({
          throwOnError: true
        })
        const { count, error } = await supabase
          .from("summaries")
          .select("id", { count: "exact", head: true })
          .eq("owner", userId!)
        if (error) throw error
        setHasSummary((count ?? 0) > 0)
      } catch {
        setHasSummary(false)
      } finally {
        setIsLoading(false)
      }
    })()
  }, [])

  if (isLoading || hasSummary) return null

  return (
    <PressableScale
      accessibilityRole="button"
      haptic="none"
      onPress={() => modalRef.current?.toggle()}
      style={styles.button}
    >
      <ThemedText variant="subhead" tone="brand">
        Don&apos;t have a PDF? Try a sample
      </ThemedText>
    </PressableScale>
  )
}

const styles = StyleSheet.create(theme => ({
  button: {
    alignSelf: "flex-start",
    minHeight: theme.size.hit,
    justifyContent: "center",
    borderRadius: theme.radius.sm,
  },
}))

export default SamplePdfModalButton
