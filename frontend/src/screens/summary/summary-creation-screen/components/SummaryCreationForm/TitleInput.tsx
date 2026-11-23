import { ThemedTextInput } from "@/src/components/ui";

type TitleInputProps = {
  value: string;
  onChange: (value: string) => void;
}

function TitleInput({ value, onChange }: TitleInputProps) {

  return <ThemedTextInput
    value={value}
    onChangeText={onChange}
    placeholder={"Title of the summary"}
    autoFocus={true}
    returnKeyType="next"
  />
}

export default TitleInput
