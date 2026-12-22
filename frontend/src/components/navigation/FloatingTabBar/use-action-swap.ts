/* eslint-disable react-hooks/immutability -- Reanimated SharedValues intentionally mutate .value. */
import { useEffect, useState } from "react";
import {
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { motion } from "@/src/theme";
import { ACTION_SCALE_OUT, EASE_OUT } from "./constants";
import type { TabBarAction } from "./types";

/**
 * Keeps the create action on screen while it changes, so a tab change reads as
 * one button turning into another. Fades the old one out, swaps, fades in.
 */
export function useActionSwap(action: TabBarAction | undefined) {
  const reduceMotion = useReducedMotion();
  const [shownAction, setShownAction] = useState<TabBarAction | undefined>(
    action,
  );
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  useEffect(() => {
    if (action === shownAction) return;

    if (reduceMotion) {
      return;
    }

    opacity.value = withTiming(
      0,
      { duration: motion.fast, easing: EASE_OUT },
      (finished) => {
        // A cancelled run never swaps, so the captured action stays current.
        if (finished) runOnJS(setShownAction)(action);
      },
    );
    scale.value = withTiming(ACTION_SCALE_OUT, {
      duration: motion.fast,
      easing: EASE_OUT,
    });
  }, [action, shownAction, reduceMotion, opacity, scale]);

  // Bring the visible action in. The first render starts at rest, so this is
  // a no-op until a swap actually happens.
  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: motion.base,
      easing: EASE_OUT,
    });
    scale.value = withTiming(1, {
      duration: motion.base,
      easing: EASE_OUT,
    });
  }, [shownAction, opacity, scale]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: reduceMotion ? 1 : scale.value }],
  }));

  return { shownAction: reduceMotion ? action : shownAction, style };
}
