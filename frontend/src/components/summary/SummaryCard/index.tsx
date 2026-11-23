import React, { useCallback, useState } from "react";
import { Modal, Pressable, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Summary } from "@/src/api/types/summary"
import OpenButton from "./OpenButton";
import DeleteButton from "./DeleteButton";
import SummaryContextProvider, { useSummary } from "@/src/context/summary/SummaryContext";
import ViewPdfButton from "./ViewPdfButton";
import SummaryCardBase from "./SummaryCardBase";
import RetryButton from "./RetryButton";
import { PressableScale } from "@/src/components/ui";


function SummaryComponent(summary: Summary) {
  return (
    <SummaryContextProvider {...summary}>
      <MainComponent />
    </SummaryContextProvider>
  )
}

function MainComponent() {

  const { theme } = useUnistyles()
  const [isPressed, setIsPressed] = useState(false)

  const dismiss = useCallback(() => {
    setIsPressed(false)
  }, [])

  return (
    <>
      <PressableScale
        accessibilityRole="button"
        clip={false}
        feedback="row"
        haptic="selection"
        onPress={() => setIsPressed(true)}
        overlayRadius={theme.radius.lg}
        style={styles.cardPressable}
      >
        <SummaryCardBase />
      </PressableScale>
      <Modal
        transparent
        statusBarTranslucent
        navigationBarTranslucent
        visible={isPressed}
        animationType={"fade"}
        onRequestClose={dismiss}
      >
        <Pressable
          onPress={dismiss}
          style={[styles.modalBackdrop, { backgroundColor: theme.colors.scrim }]}
        >
          <View style={styles.modalContent}>
            <SummaryCardBase />
            <ActionsContainer dismiss={dismiss} />
          </View>
        </Pressable>
      </Modal>
    </>
  )
}


const ActionsContainer = ({ dismiss }: { dismiss: () => void }) => {

  const { status } = useSummary()

  return (
    <View style={styles.actionsContainer}>
      {
        status === "success"
          ? <OpenButton modalDismissFn={dismiss} />
          : <RetryButton modalDismissFn={dismiss} />
      }
      <ViewPdfButton />
      <DeleteButton modalDismissFn={dismiss} />
    </View>
  )
}


const styles = StyleSheet.create(theme => ({
  cardPressable: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "stretch",
    paddingTop: theme.space.md,
    gap: theme.space.sm
  },
  modalBackdrop: {
    flex: 1,
    padding: theme.space.lg,
    justifyContent: "center"
  },
  modalContent: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
  },
}))

export { default as SummaryCardBase } from "./SummaryCardBase";
export default SummaryComponent
