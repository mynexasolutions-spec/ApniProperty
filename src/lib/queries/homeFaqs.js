import { createClient, createAdminClient } from "@/lib/supabase/server";

export async function getActiveHomeFaqs() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("home_faqs")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.warn("getActiveHomeFaqs:", error.message);
    return [];
  }
  return data || [];
}

export async function getAllHomeFaqs() {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("home_faqs")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.warn("getAllHomeFaqs:", error.message);
    return [];
  }
  return data || [];
}
