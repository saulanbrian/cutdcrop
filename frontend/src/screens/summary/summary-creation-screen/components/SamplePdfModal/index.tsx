import { ThemedText, ThemedView, TransparentModalView, TransparentModalViewRef } from "@/src/components/ui";
import PdfDocument from "@/src/components/summary/PdfDocument";
import { useRef } from "react";
import { Dimensions, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import SamplePdfModalButton from "./SamplePdfModalButton";
import TryButton from "./TryButton";

function SamplePdfModal() {

  const modalRef = useRef<TransparentModalViewRef | null>(null)

  return (
    <>
      <SamplePdfModalButton modalRef={modalRef} />
      <TransparentModalView ref={modalRef}>
        <ThemedView style={styles.container} level="raised">
          <ThemedText variant="title3">
            Sample PDF
          </ThemedText>
          <View style={styles.pdfContainer}>
            <PdfDocument path="sample.pdf" />
          </View>
          <TryButton modalRef={modalRef} />
        </ThemedView>
      </TransparentModalView>
    </>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    gap: theme.space.md,
    padding: theme.space.lg,
    borderRadius: theme.radius.xl,
    borderCurve: "continuous",
    boxShadow: theme.elevation.overlay,
  },
  pdfContainer: {
    height: Dimensions.get('window').height * 0.5,
    width: Dimensions.get('window').width * 0.8,
    borderRadius: theme.radius.md,
    overflow: "hidden",
  },
}))

export default SamplePdfModal
