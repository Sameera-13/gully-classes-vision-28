const { createClient } = require("@supabase/supabase-js");

module.exports = async (req, res) => {
    // 1. Handle CORS Preflight
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // 2. Set CORS Headers
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    // 3. Method Check
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed. Use GET.' });
    }

    try {
        const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            return res.status(500).json({ error: "Missing Supabase configuration" });
        }

        const supabase = createClient(supabaseUrl, supabaseKey);

        // 1. Get count from safai_yatra_registrations
        const { count: pCount, error: pErr } = await supabase
            .from("safai_yatra_registrations")
            .select('*', { count: 'exact', head: true });

        // 2. Get count from volunteers
        const { count: fCount, error: fErr } = await supabase
            .from("volunteers")
            .select('*', { count: 'exact', head: true })
            .ilike("interest", "%Safai Yatra%");

        return res.status(200).json({
            success: true,
            total: (pCount || 0) + (fCount || 0),
            primary: pCount || 0,
            fallback: fCount || 0,
            debug: { pErr, fErr }
        });
    } catch (error) {
        console.error("Stats fetching error:", error);
        return res.status(500).json({ error: error.message || "Failed to fetch stats" });
    }
}
