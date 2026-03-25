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
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed. Use POST." });
    }

    try {
        if (!req.body) {
            return res.status(400).json({ error: "Missing request body" });
        }
        const { full_name, email, phone, location, day, message } = req.body;

        if (!full_name || !email || !phone || !location) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        // Initialize Supabase
        const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            console.error("Missing Supabase configuration");
            return res.status(500).json({ error: "Server configuration error: Database keys missing" });
        }

        const supabase = createClient(supabaseUrl, supabaseKey);

        console.log(`Live registration: ${full_name} (${location})`);

        // 1. Attempt primary insert
        const { error: primaryError } = await supabase
            .from("safai_yatra_registrations")
            .insert([{
                full_name: full_name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                location: location.trim(),
                day: day || null,
                message: message || null,
            }]);

        if (primaryError) {
            console.warn("Primary table failed, falling back:", primaryError.message);

            const names = (full_name || "").trim().split(/\s+/);
            const firstName = names[0] || "Volunteer";
            const lastName = names.length > 1 ? names.slice(1).join(" ") : "User";

            const { error: fallbackError } = await supabase
                .from("volunteers")
                .insert([{
                    first_name: firstName,
                    last_name: lastName,
                    email: email.trim(),
                    phone: phone.trim(),
                    interest: `Safai Yatra: ${location} (Day ${day})`,
                    message: message || "Safai Yatra Volunteer Registration",
                    status: 'pending'
                }]);

            if (fallbackError) {
                console.error("Fallback insert failed:", fallbackError);
                throw new Error("Critical database failure on both primary and fallback tables.");
            }

            return res.status(200).json({
                success: true,
                message: "Registered successfully (fallback)",
                table: "volunteers"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Registered successfully",
            table: "safai_yatra_registrations"
        });

    } catch (error) {
        console.error("Live registration error hook:", error);
        return res.status(500).json({ 
            error: error.message || "An internal error occurred during registration",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};
