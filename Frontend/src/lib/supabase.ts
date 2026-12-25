
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string || "";
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) as string || "";

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase URL or Key is missing from environment variables. Supabase features will be disabled.");
}

// Provide fallback values to prevent createClient from throwing uncaught errors on page load
export const supabase = createClient(
    supabaseUrl || "https://placeholder-project.supabase.co",
    supabaseAnonKey || "placeholder-anon-key",
    {
        auth: {
            storage: typeof window !== 'undefined' ? window.sessionStorage : undefined,
        }
    }
);

