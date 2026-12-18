import { useCallback } from "react";
import { useNavigation } from "@react-navigation/native";
import { useUnistyles } from "react-native-unistyles";
import { FontAwesome } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { SummaryNavigationProp } from "@/src/navigation/summary/types";
import { Summary } from "@/src/api/types/summary";

type ViewPdfButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function ViewPdfButton({ summary, onDismiss }: ViewPdfButtonProps) {
  const navigation = useNavigation<SummaryNavigationProp>();
  const { theme } = useUnistyles();
  const { id } = summary;

  const handlePress = useCallback(() => {
    navigation.navigate("SummaryPdfView", { summaryId: id });
    // The modal belongs to this screen; dismiss it or it stays open over the
    // pushed PDF screen.
    onDismiss();
  }, [id, onDismiss, navigation]);

  return (
    <ActionTile onPress={handlePress}>
      <FontAwesome
        name={"file-pdf-o"}
        size={theme.size.icon.lg}
        color={theme.colors.primary}
      />
      <ThemedText variant="caption" tone="secondary">
        PDF
      </ThemedText>
    </ActionTile>
  );
}

export default ViewPdfButton;
