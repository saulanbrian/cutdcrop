import { useCallback } from "react";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";
import { Ionicons } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { SummaryNavigationProp } from "@/src/navigation/summary/types";
import { Summary } from "@/src/api/types/summary";

type OpenButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function OpenButton({ summary, onDismiss }: OpenButtonProps) {
  const navigation = useNavigation<SummaryNavigationProp>();
  const { theme } = useUnistyles();
  const { id } = summary;

  const handleOpen = useCallback(() => {
    navigation.navigate("SummaryDetail", { id });
    onDismiss();
  }, [id, onDismiss, navigation]);

  return (
    <ActionTile onPress={handleOpen} style={styles.button}>
      <Ionicons
        name={"open-outline"}
        color={theme.colors.onPrimary}
        size={theme.size.icon.lg}
      />
      <ThemedText variant="caption" tone="onAccent">
        Read
      </ThemedText>
    </ActionTile>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    flexDirection: "row",
    flexGrow: 1,
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    gap: theme.space.sm,
  },
}));

export default OpenButton;
