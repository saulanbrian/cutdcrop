import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import ThemedText from "./ThemedText";

type FormSectionProps = {
  label: string;
  hint?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * A labelled block of a form. The label carries the group, the gap carries
 * the separation from the next section.
 */
function FormSection({ label, hint, children, style }: FormSectionProps) {
  return (
    <View style={[styles.section, style]}>
      <View style={styles.header}>
        <ThemedText variant="overline" tone="secondary">
          {label}
        </ThemedText>
        {hint ? (
          <ThemedText variant="caption" tone="tertiary">
            {hint}
          </ThemedText>
        ) : null}
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  section: {
    gap: theme.space.md,
  },
  header: {
    gap: theme.space.xxs,
  },
}))

export default FormSection
