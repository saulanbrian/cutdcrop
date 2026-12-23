import { MutationStatus } from "@tanstack/react-query";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import GenerateButton from "./GenerateButton";

type FooterProps = {
  disabled: boolean;
  status: MutationStatus;
  onSubmit: () => void;
};

function Footer({
  disabled,
  status,
  onSubmit,
}: FooterProps) {
  const { bottom } = useSafeAreaInsets();
  const { theme } = useUnistyles();

  return (
    <View
      style={[
        styles.footer,
        { paddingBottom: Math.max(bottom, theme.space.md) },
      ]}
    >
      <GenerateButton
        disabled={disabled}
        status={status}
        onSubmit={onSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  footer: {
    borderTopColor: theme.colors.outlineVariant,
    borderTopWidth: theme.border.hairline,
    paddingTop: theme.space.md,
  },
}));

export default Footer;
