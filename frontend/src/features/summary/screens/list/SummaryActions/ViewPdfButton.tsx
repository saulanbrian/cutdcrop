import { useCallback } from "react";
import { useUnistyles } from "react-native-unistyles";
import { FontAwesome } from "@expo/vector-icons";
import { ActionTile, ThemedText } from "@/src/components/ui";
import { useRouter } from "expo-router";
import { Summary } from "@/src/api/types/summary";

type ViewPdfButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function ViewPdfButton({ summary, onDismiss }: ViewPdfButtonProps) {
  const router = useRouter();
  const { theme } = useUnistyles();
  const { id } = summary;

  const handlePress = useCallback(() => {
    router.navigate({
      pathname: "/summary/pdf-preview/[summaryId]",
      params: { summaryId: id },
    });
    // The modal belongs to this screen; dismiss it or it stays open over the
    // pushed PDF screen.
    onDismiss();
  }, [id, onDismiss, router]);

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
