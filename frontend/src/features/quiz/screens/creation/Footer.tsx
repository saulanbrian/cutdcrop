import { ThemedButton } from "@/src/components/ui";
import { MutationStatus } from "@tanstack/react-query";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import GenerateButton from "./GenerateButton";

type FooterProps = {
  isEmpty: boolean;
  disabled: boolean;
  status: MutationStatus;
  onSubmit: () => void;
};

function Footer({ isEmpty, disabled, status, onSubmit }: FooterProps) {
  const router = useRouter();
  const { theme } = useUnistyles();

  return (
    <View style={styles.footer}>
      {isEmpty ? (
        <ThemedButton
          variant="with-icon"
          icon={
            <MaterialIcons
              color={theme.colors.onPrimary}
              name="menu-book"
              size={theme.size.icon.md}
              includeFontPadding={false}
              style={{ lineHeight: theme.size.icon.md, textAlignVertical: "center" }}
            />
          }
          title="Go to Summaries"
          onPress={() => router.dismissTo("/summary")}
        />
      ) : (
        <GenerateButton
          disabled={disabled}
          status={status}
          onSubmit={onSubmit}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  footer: {
    flexShrink: 0,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.space.page,
    paddingTop: theme.space.md,
  },
}));

export default Footer;
