import { SummaryNavigationProp } from "@/src/navigation/summary/types"
import { useNavigation } from "@react-navigation/native"
import { useCallback } from "react"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import ModalActionButton from "./ModalActionButton"
import { Ionicons } from "@expo/vector-icons"
import { ThemedText } from "@/src/components/ui"
import { useSummary } from "@/src/context/summary/SummaryContext"


function OpenButton({ modalDismissFn }: { modalDismissFn: () => void }) {

  const navigation = useNavigation<SummaryNavigationProp>()
  const { theme } = useUnistyles()
  const { id } = useSummary()

  const handleOpen = useCallback(() => {
    navigation.navigate("SummaryDetail", { id })
    modalDismissFn()
  }, [id, modalDismissFn, navigation])

  return (
    <ModalActionButton
      onPress={handleOpen}
      style={styles.button}
    >
      <Ionicons
        name={"open-outline"}
        color={theme.colors.onAccent}
        size={theme.size.icon.lg}
      />
      <ThemedText variant="caption" tone="onAccent">
        Read
      </ThemedText>
    </ModalActionButton>
  )
}

const styles = StyleSheet.create(theme => ({
  button: {
    flexDirection: "row",
    flexGrow: 1,
    backgroundColor: theme.colors.brand,
    borderColor: theme.colors.brand,
    gap: theme.space.sm,
  },
}))

export default OpenButton
