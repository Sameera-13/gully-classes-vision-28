import { createClient } from "@supabase/supabase-js";

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const supabaseUrl = process.env.VITE_SUPABASE_URL;
        // Use service role key if available for full access
        const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            return res.status(500).json({ error: "Missing Supabase configuration" });
        }

        const fetchHeaders = {
            "apikey": supabaseKey,
            "Authorization": `Bearer ${supabaseKey}`,
            "Content-Type": "application/json"
        };

        // 1. Get count from safai_yatra_registrations
        const pResponse = await fetch(`${supabaseUrl}/rest/v1/safai_yatra_registrations?select=id`, {
            method: 'HEAD',
            headers: { ...fetchHeaders, "Prefer": "count=exact" }
        });
        const pCount = parseInt(pResponse.headers.get("content-range")?.split("/")?.[1] || "0");

        // 2. Get count from volunteers
        const fResponse = await fetch(`${supabaseUrl}/rest/v1/volunteers?interest=ilike.*Safai Yatra*&select=id`, {
            method: 'HEAD',
            headers: { ...fetchHeaders, "Prefer": "count=exact" }
        });
        const fCount = parseInt(fResponse.headers.get("content-range")?.split("/")?.[1] || "0");

        return res.status(200).json({
            success: true,
            total: pCount + fCount,
            primary: pCount,
            fallback: fCount
        });
    } catch (error) {
        console.error("Error fetching stats:", error);
        return res.status(500).json({ error: "Failed to fetch stats" });
    }
}
