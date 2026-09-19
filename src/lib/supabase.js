import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  console.warn(
    "Supabase environment variables are missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.",
  );
}

export const supabase = createClient(
  supabaseUrl || "",
  supabasePublishableKey || "",
);

export async function testSupabaseConnection() {
  try {
    const { error } = await supabase.from("profiles").select("id").limit(1);

    if (error) {
      return {
        ok: false,
        message: error.message,
      };
    }

    return {
      ok: true,
      message: "Supabase connection successful.",
    };
  } catch (error) {
    return {
      ok: false,
      message: error.message,
    };
  }
}
