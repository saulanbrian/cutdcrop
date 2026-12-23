import { useCallback } from "react";
import { useRouter } from "expo-router";
import { Summary } from "@/src/api/types/summary";
import IconActionButton from "./IconActionButton";

type ViewPdfButtonProps = {
  summary: Summary;
  onDismiss: () => void;
};

function ViewPdfButton({ summary, onDismiss }: ViewPdfButtonProps) {
  const router = useRouter();
  const { id } = summary;

  const handlePress = useCallback(() => {
    router.navigate({
      pathname: "/summary/pdf-preview/[summaryId]",
      params: { summaryId: id },
    });
    // Collapse the expanded row before navigating away from the list.
    onDismiss();
  }, [id, onDismiss, router]);

  return (
    <IconActionButton
      icon="picture-as-pdf"
      label="View PDF"
      onPress={handlePress}
    />
  );
}

export default ViewPdfButton;
