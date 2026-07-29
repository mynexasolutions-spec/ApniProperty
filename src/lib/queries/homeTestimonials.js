import { createClient, createAdminClient } from "@/lib/supabase/server";

export async function getActiveHomeTestimonials() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("home_testimonials")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.warn("getActiveHomeTestimonials:", error.message);
    return [];
  }
  return data || [];
}

export async function getAllHomeTestimonials() {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("home_testimonials")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.warn("getAllHomeTestimonials:", error.message);
    return [];
  }
  return data || [];
}
