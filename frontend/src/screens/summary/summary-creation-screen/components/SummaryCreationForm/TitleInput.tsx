import { ThemedTextInput } from "@/src/components/ui";
import { StyleSheet } from "react-native-unistyles";

type TitleInputProps = {
  value: string;
  onChange: (value: string) => void;
}

function TitleInput({ value, onChange }: TitleInputProps) {

  return <ThemedTextInput
    bare
    value={value}
    onChangeText={onChange}
    placeholder={"Title"}
    autoFocus={true}
    returnKeyType="next"
    accessibilityLabel="Title"
    style={styles.input}
  />
}

const styles = StyleSheet.create(theme => ({
  input: {
    ...theme.type.title2,
    paddingVertical: theme.space.xs,
  },
}))

export default TitleInput
