import { useCallback, useRef, useState } from "react";
import { Pressable, TextInput } from "react-native";
import type { TextInputInstance } from "react-native";
import { ThemedText, ThemedView } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";

const CODE_LENGTH = 8

function VerificationCodeInput({
  onChangeCode
}: { onChangeCode: (code: string) => void }) {

  const [rawCode, setRawCode] = useState('')
  const [code, setCode] = useState<string[]>(
    new Array(CODE_LENGTH).fill(null)
  )
  const inputRef = useRef<TextInputInstance>(null)

  const handleCodeChange = useCallback((c: string) => {
    setRawCode(c)
    const unchangedCharsLength = code.length - c.split('').length
    setCode([
      ...c.split(''),
      ...new Array(unchangedCharsLength).fill(null)
    ])
    onChangeCode(c)
  }, [code, onChangeCode])

  return (
    <Pressable
      style={styles.container}
      onPress={() => {
        inputRef.current?.blur()
        setTimeout(() => {
          inputRef.current?.focus()
        }, 50)
      }}
    >
      <TextInput
        ref={inputRef}
        value={rawCode}
        onChangeText={handleCodeChange}
        maxLength={CODE_LENGTH}
        keyboardType={"numeric"}
        style={styles.textInput}
      />
      {code.map((c, i) => (
        <CodeInput char={c} key={i.toString()} />
      ))}
    </Pressable>
  )
}

const CodeInput = ({ char }: { char: string | null }) => {

  return (
    <ThemedView style={styles.codeInput} level="surface">
      <ThemedText variant="headline">
        {char || "*"}
      </ThemedText>
    </ThemedView>
  )
}

const styles = StyleSheet.create(theme => ({
  codeInput: {
    borderRadius: theme.radius.sm,
    height: theme.size.control.sm,
    aspectRatio: 1,
    flexShrink: 1,
    borderWidth: theme.border.hairline,
    borderColor: theme.colors.outline,
    justifyContent: "center",
    alignItems: "center"
  },
  container: {
    flexDirection: "row",
    gap: theme.space.xs
  },
  textInput: {
    position: "absolute",
    opacity: 0
  }
}))

export default VerificationCodeInput
