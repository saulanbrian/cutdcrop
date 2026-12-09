import { supabase } from "@/supabase/client";
import { getUserIdAsync } from "./auth";

export async function getProfile() {

  const userId = await getUserIdAsync()

  const { data, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single()

  if (profileError) throw profileError

  return data
}
