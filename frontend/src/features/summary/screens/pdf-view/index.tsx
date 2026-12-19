import { useGetSummary } from "@/src/api/queries/summary";
import { ThemedScreen } from "@/src/components/ui";
import PdfDocument from "../../components/PdfDocument";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native-unistyles";

function SummaryPdfView() {

  const { summaryId } = useLocalSearchParams<{ summaryId: string }>()

  return (
    <ThemedScreen style={styles.screen}>
      <Content id={summaryId} />
    </ThemedScreen>
  )
}

const Content = ({ id }: { id: string }) => {

  const { data: summary } = useGetSummary(id)

  return <PdfDocument path={summary.document_url} />
}

const styles = StyleSheet.create(() => ({
  screen: {
    flex: 1,
    paddingHorizontal: 0
  }
}))

export default SummaryPdfView
