import { ThemedText, ThemedTextInput } from "@/src/components/ui";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

type DescriptionInputProps = {
  value: string;
  onChange: (value: string) => void;
}

function DescriptionInput({ value, onChange }: DescriptionInputProps) {

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <ThemedText variant="caption" tone="tertiary">Description</ThemedText>
        <ThemedText variant="caption" tone="tertiary">Optional</ThemedText>
      </View>
      <ThemedTextInput
        bare
        value={value}
        onChangeText={onChange}
        placeholder="What is this summary about?"
        multiline={true}
        accessibilityLabel="Description"
        style={styles.input}
      />
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    gap: theme.space.xs,
  },
  labelRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  input: {
    backgroundColor: theme.colors.surfaceContainerLowest,
    borderColor: theme.colors.outlineVariant,
    borderRadius: theme.radius.lg,
    borderWidth: theme.border.hairline,
    minHeight: (theme.type.body.lineHeight ?? 24) * 3,
    paddingHorizontal: theme.space.md,
    paddingVertical: theme.space.sm,
    textAlignVertical: "top",
  },
}))

export default DescriptionInput
