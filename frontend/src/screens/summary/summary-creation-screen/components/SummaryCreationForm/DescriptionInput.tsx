import { ThemedTextInput } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";

type DescriptionInputProps = {
  value: string;
  onChange: (value: string) => void;
}

function DescriptionInput({ value, onChange }: DescriptionInputProps) {

  return (
    <ThemedTextInput
      bare
      value={value}
      onChangeText={onChange}
      placeholder={"What is this summary about?"}
      multiline={true}
      accessibilityLabel="Description"
      style={styles.input}
    />
  )
}

const styles = StyleSheet.create(theme => ({
  input: {
    textAlignVertical: "top",
    minHeight: (theme.type.body.lineHeight ?? 24) * 2,
  },
}))

export default DescriptionInput
