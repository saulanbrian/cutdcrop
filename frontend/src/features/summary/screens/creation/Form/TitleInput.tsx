import { ThemedText, ThemedTextInput } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type TitleInputProps = {
  value: string;
  onChange: (value: string) => void;
}

function TitleInput({ value, onChange }: TitleInputProps) {

  return (
    <View style={styles.container}>
      <ThemedText variant="caption" tone="tertiary">Title</ThemedText>
      <ThemedTextInput
        bare
        value={value}
        onChangeText={onChange}
        placeholder="e.g. Biology Chapter 4"
        returnKeyType="next"
        accessibilityLabel="Title"
        style={styles.input}
      />
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    gap: theme.space.xs,
  },
  input: {
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.radius.lg,
    borderWidth: theme.border.hairline,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
  },
}))

export default TitleInput
