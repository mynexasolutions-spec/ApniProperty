import { createClient, createAdminClient } from "@/lib/supabase/server";

export async function getActiveHomeBanners() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("home_banners")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    // Falls back to the Hero component's built-in default slides — most
    // commonly because the 0003_home_banners.sql migration hasn't been run
    // against this Supabase project yet.
    console.warn("getActiveHomeBanners:", error.message);
    return [];
  }
  return data || [];
}

export async function getAllHomeBanners() {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("home_banners")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.warn("getAllHomeBanners:", error.message);
    return [];
  }
  return data || [];
}
