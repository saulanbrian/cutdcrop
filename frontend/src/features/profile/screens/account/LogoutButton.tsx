import { FontAwesome } from "@expo/vector-icons";
import { useCallback, useState } from "react";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { useAuth } from "@/src/api/hooks/auth/use-auth";
import { ThemedButton, ThemedAlert } from "@/src/components/ui";

function LogoutButton() {
  const { theme } = useUnistyles();
  const [confirmVisible, setConfirmVisible] = useState(false);
  const { signOut } = useAuth();

  const handlePress = useCallback(() => {
    setConfirmVisible(true);
  }, []);

  return (
    <View>
      <ThemedButton
        variant="ghost"
        onPress={handlePress}
        style={styles.button}
        icon={
          <FontAwesome
            name="sign-out"
            color={theme.colors.error}
            size={theme.size.icon.md}
          />
        }
        title="Log out"
        textVariant="headline"
        textTone="danger"
      />
      <ThemedAlert
        visible={confirmVisible}
        title="Sign out"
        text="You can sign back in at any time."
        primaryAction={{
          onDispatch: signOut,
          title: "Sign out",
          warning: true,
        }}
        secondaryAction={{
          onDispatch: () => setConfirmVisible(false),
          title: "Cancel",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    flexDirection: "row",
    gap: theme.space.md,
    alignItems: "center",
    justifyContent: "center",
    minHeight: theme.size.hit,
    paddingHorizontal: theme.space.lg,
    paddingVertical: theme.space.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.errorContainer,
    borderWidth: theme.border.thin,
    borderColor: theme.colors.error,
  },
}));

export default LogoutButton;
