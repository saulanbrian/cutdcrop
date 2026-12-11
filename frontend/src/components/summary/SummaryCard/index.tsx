import React, { useCallback, useEffect, useState } from "react";
import { Modal, Pressable, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Summary } from "@/src/api/types/summary"
import { easing, motion } from "@/src/theme";
import OpenButton from "./OpenButton";
import DeleteButton from "./DeleteButton";
import SummaryContextProvider, { useSummary } from "@/src/context/summary/SummaryContext";
import ViewPdfButton from "./ViewPdfButton";
import SummaryCardBase from "./SummaryCardBase";
import RetryButton from "./RetryButton";
import { PressableScale } from "@/src/components/ui";

const EASE_OUT = Easing.bezier(...easing.out)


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
  const reduceMotion = useReducedMotion()

  // Two values: the scrim arrives quickly, the card settles a little later, so
  // the card reads as landing on top of the scrim instead of fading with it.
  const fade = useSharedValue(0)
  const pop = useSharedValue(0)

  const dismiss = useCallback(() => {
    setIsPressed(false)
  }, [])

  useEffect(() => {
    if (!isPressed) {
      fade.set(0)
      pop.set(0)
      return
    }
    fade.set(withTiming(1, { duration: motion.fast, easing: EASE_OUT }))
    pop.set(withTiming(1, { duration: motion.base, easing: EASE_OUT }))
  }, [fade, isPressed, pop])

  const scrimStyle = useAnimatedStyle(() => ({ opacity: fade.get() }))

  const cardStyle = useAnimatedStyle(() => ({
    opacity: pop.get(),
    // Scale up from 0.96, never from 0: nothing appears from nothing.
    transform: [{ scale: reduceMotion ? 1 : 0.96 + pop.get() * 0.04 }],
  }))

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
        animationType={"none"}
        onRequestClose={dismiss}
      >
        <View style={styles.modalRoot}>
          <Animated.View
            style={[
              styles.scrim,
              { backgroundColor: theme.colors.scrim },
              scrimStyle,
            ]}
          >
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              onPress={dismiss}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
          <Animated.View
            pointerEvents="box-none"
            style={[styles.modalContent, cardStyle]}
          >
            <SummaryCardBase />
            <ActionsContainer dismiss={dismiss} />
          </Animated.View>
        </View>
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
  modalRoot: {
    flex: 1,
    padding: theme.space.lg,
    justifyContent: "center"
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: theme.radius.lg,
  },
  modalContent: {
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
  },
}))

export { default as SummaryCardBase } from "./SummaryCardBase";
export default SummaryComponent
