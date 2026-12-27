import { useState } from "react";

export type CreationDocument = {
  file: ArrayBuffer;
  title: string;
  meta?: string;
  uri?: string;
}

export function useSummaryCreationForm() {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [document, setDocument] = useState<CreationDocument | null>(null)

  return {
    title,
    description,
    document,
    setTitle,
    setDescription,
    setDocument,
  }
}
