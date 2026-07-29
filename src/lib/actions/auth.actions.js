"use server";

import { createAdminClient } from "@/lib/supabase/server";

export async function adminCreateUser({ email, password, fullName, phone }) {
  try {
    const supabaseAdmin = createAdminClient();

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Bypasses email confirmation
      user_metadata: {
        full_name: fullName,
        phone: phone,
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, user: data.user };
  } catch (err) {
    return { success: false, error: err.message || "An unexpected error occurred." };
  }
}
