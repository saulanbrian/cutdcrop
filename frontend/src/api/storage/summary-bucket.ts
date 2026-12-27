import { supabase } from "@/supabase/client";
import { getUserIdAsync } from "@/src/api/services/auth";

export function getDocumentPublicUrl(path: string) {
  return supabase.storage
    .from("summary_bucket")
    .getPublicUrl(path)
    .data.publicUrl;
}

export async function uploadDocument({
  document,
  documentTitle,
  summaryTitle
}: {
  summaryTitle: string;
  document: ArrayBuffer;
  documentTitle: string
}) {

  const userId = await getUserIdAsync()
  const formattedSummaryTitle = summaryTitle.split(' ').join('-').toLowerCase()
  const path = `${userId}/${formattedSummaryTitle}/document/${documentTitle}`

  const { data, error } = await supabase.storage
    .from("summary_bucket")
    .upload(path, document, {
      contentType: 'application/pdf'
    })

  return { data, error, uri: path }

}
