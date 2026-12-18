import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import ThemedText from "./ThemedText";

type FormFooterProps = {
  /** Why the form cannot be submitted yet. Hidden when the form is ready. */
  hint?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * The fixed bottom bar of a creation form: an optional hint above the
 * submit action, on the screen background with a hairline top border.
 */
function FormFooter({ hint, children, style }: FormFooterProps) {
  return (
    <View style={[styles.footer, style]}>
      {hint ? (
        <ThemedText variant="caption" tone="tertiary">
          {hint}
        </ThemedText>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create(theme => ({
  footer: {
    backgroundColor: theme.colors.background,
    borderTopColor: theme.colors.outlineVariant,
    borderTopWidth: theme.border.hairline,
    gap: theme.space.sm,
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.md,
  },
}));

export default FormFooter;
