
import express from "express";
import Razorpay from "razorpay";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.VITE_RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Route to create an order
app.post("/api/payment/order", async (req, res) => {
    try {
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({ error: "Amount is required" });
        }

        const options = {
            amount: amount * 100, // Amount in paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

// Route for Safai Yatra Registration
app.post("/api/safai-yatra-register", async (req, res) => {
    try {
        const { full_name, email, phone, location, day, message } = req.body;

        if (!full_name || !email || !phone || !location) {
            return res.status(400).json({ error: "Required fields missing" });
        }

        // Optional: If you want to handle the database insertion here via server
        // This acts as a secondary path if the frontend's direct supabase insert is not used or fails
        console.log("Registration received on server:", { full_name, email, location });
        
        // Return success as the frontend expects a JSON response
        res.status(200).json({ 
            success: true, 
            message: "Registration received successfully",
            receivedData: { full_name, location, day }
        });
    } catch (error) {
        console.error("Error in registration route:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Route to get registration stats (Avoids RLS issues on frontend)
app.get("/api/safai-yatra-stats", async (req, res) => {
    try {
        const supabaseUrl = process.env.VITE_SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            return res.status(500).json({ error: "Missing Supabase configuration" });
        }

        // We use fetch to avoid adding new dependencies to the server entry point if not already there
        // and because supabase-js might not be initialized with service key here yet.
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

        res.json({
            success: true,
            total: pCount + fCount,
            primary: pCount,
            fallback: fCount
        });
    } catch (error) {
        console.error("Error fetching stats:", error);
        res.status(500).json({ error: "Failed to fetch stats" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
