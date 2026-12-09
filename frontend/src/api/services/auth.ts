import * as SecureStore from "expo-secure-store"

export async function getUserIdAsync(): Promise<string> {
  const userId = await SecureStore.getItemAsync("user_id")
  if (!userId) throw new Error("No user logged in")
  return userId
}
