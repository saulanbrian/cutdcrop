import { ErrorScreen, LoadingScreen, ThemedView } from '@/src/components/ui'
import { supabase } from '@/supabase/client'
import { useState } from 'react'
import type { StyleProp, ViewStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

type PdfDocumentProps = {
  path: string
  style?: StyleProp<ViewStyle>
}

function PdfDocument({ path, style }: PdfDocumentProps) {
  const [failed, setFailed] = useState(false)
  const uri = supabase.storage
    .from('summary_bucket')
    .getPublicUrl(path)
    .data
    .publicUrl

  if (failed) {
    return (
      <ThemedView style={[styles.container, style]}>
        <ErrorScreen />
      </ThemedView>
    )
  }

  if (!uri) {
    return (
      <ThemedView style={[styles.container, style]}>
        <LoadingScreen />
      </ThemedView>
    )
  }

  return (
    <ThemedView style={[styles.container, style]}>
      <iframe
        src={uri}
        title="PDF document"
        onError={() => setFailed(true)}
        style={{ border: 0, height: '100%', width: '100%' }}
      />
    </ThemedView>
  )
}

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
  },
}))

export default PdfDocument
