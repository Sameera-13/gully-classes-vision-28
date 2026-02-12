const Razorpay = require("razorpay");
const crypto = require("crypto");
const { createClient } = require("@supabase/supabase-js");

module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ error: "Missing required parameters" });
        }

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex");

        if (expectedSignature === razorpay_signature) {
            // Payment verification successful

            // Initialize Supabase Client (Backend only)
            const supabase = createClient(
                process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL,
                process.env.SUPABASE_SERVICE_ROLE_KEY
            );

            // Insert into donations table
            const { error } = await supabase.from("donations").insert({
                payment_id: razorpay_payment_id,
                order_id: razorpay_order_id,
                status: "success",
                payment_method: "razorpay",
                created_at: new Date().toISOString(),
            });

            if (error) {
                console.error("Error inserting donation:", error);
                // We still return success to frontend as payment was successful, 
                // but log the DB error for manual reconciliation if needed.
            }

            return res.status(200).json({ status: "success" });
        } else {
            return res.status(400).json({ status: "failure", message: "Invalid signature" });
        }
    } catch (error) {
        console.error("Error verifying payment:", error);
        res.status(500).json({ error: error.message });
    }
};
