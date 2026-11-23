import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

export function useReduceMotion() {

  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    if (AccessibilityInfo.isReduceMotionEnabled) {
      AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion)
    }
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduceMotion,
    )
    return () => subscription.remove()
  }, [])

  return reduceMotion
}
