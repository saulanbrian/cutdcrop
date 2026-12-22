import * as FileSystem from "expo-file-system/legacy"


export default async function checkFileSize({
  uri
}: {
  uri: string;
}): Promise<number | null> {
  const file = await FileSystem.getInfoAsync(uri)
  return file.exists && !file.isDirectory ? file.size : null
}
