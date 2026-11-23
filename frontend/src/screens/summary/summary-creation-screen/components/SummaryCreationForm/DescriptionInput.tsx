import { ThemedTextInput } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";

type DescriptionInputProps = {
  value: string;
  onChange: (value: string) => void;
}

function DescriptionInput({ value, onChange }: DescriptionInputProps) {

  return (
    <ThemedTextInput
      value={value}
      onChangeText={onChange}
      placeholder={"Describe this summary..."}
      multiline={true}
      style={styles.descriptionInput}
    />
  )
}

const styles = StyleSheet.create(theme => ({
  descriptionInput: {
    textAlignVertical: 'top',
    minHeight: (theme.type.body.lineHeight ?? 24) * 3 + theme.space.xl,
  },
}))

export default DescriptionInput
