import { usePreventRemove } from "expo-router";
import { useCallback, useRef, useState } from "react";
import ThemedAlert from "./ThemedAlert";

type ExitConfirmationModalProps = {
  title: string;
  text: string;
  primaryTitle?: string;
  secondaryTitle?: string;
  warning?: boolean;
}

function ExitConfirmationModal({
  title,
  text,
  primaryTitle = "Continue",
  secondaryTitle = "Cancel",
  warning = true,
}: ExitConfirmationModalProps) {

  const [visible, setVisible] = useState(false)
  const [blockRemoval, setBlockRemoval] = useState(true)
  const repeatRef = useRef<(() => void) | null>(null)

  const disablePrevention = usePreventRemove(blockRemoval, ({ repeat }) => {
    repeatRef.current = repeat
    setVisible(true)
  })

  const onDispatch = useCallback(() => {
    // Allow the blocked removal, then replay the exact action that was blocked.
    setBlockRemoval(false)
    disablePrevention()
    repeatRef.current?.()
  }, [disablePrevention])

  const onCancel = useCallback(() => setVisible(false), [])

  return <ThemedAlert
    title={title}
    text={text}
    visible={visible}
    primaryAction={{
      title: primaryTitle,
      warning,
      onDispatch,
    }}
    secondaryAction={{
      title: secondaryTitle,
      onDispatch: onCancel,
    }}
  />
}

export default ExitConfirmationModal
