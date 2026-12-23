import {
  ThemedButton,
  ThemedText,
  ThemedView,
} from "@/src/components/ui";
import PdfDocument from "../../components/PdfDocument";
import { Dimensions, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { MutationStatus } from "@tanstack/react-query";

type SamplePdfPreviewProps = {
  onTry: () => void;
  tryStatus: MutationStatus;
};

/**
 * Sample summary preview: the sample PDF and the action that creates it.
 * The screen owns the modal around it.
 */
function SamplePdfPreview({ onTry, tryStatus }: SamplePdfPreviewProps) {
  return (
    <ThemedView style={styles.container} level="raised">
      <ThemedText variant="title3">Sample PDF</ThemedText>
      <View style={styles.pdfContainer}>
        <PdfDocument path="sample.pdf" />
      </View>
      <ThemedButton
        onPress={() => onTry()}
        title={tryStatus === "pending" ? "Creating summary..." : "Try it now"}
        loading={tryStatus === "pending"}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.space.md,
    padding: theme.space.lg,
    borderRadius: theme.radius.xl,
    borderCurve: "continuous",
    boxShadow: theme.elevation.overlay,
  },
  pdfContainer: {
    height: Dimensions.get("window").height * 0.5,
    width: Dimensions.get("window").width * 0.8,
    borderRadius: theme.radius.md,
    overflow: "hidden",
  },
}));

export default SamplePdfPreview;
