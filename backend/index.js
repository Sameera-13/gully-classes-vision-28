import express from "express";
import Razorpay from "razorpay";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// Health check (used to verify deployment, e.g. Coolify health checks)
app.get(["/", "/health"], (req, res) => {
    res.json({ status: "ok" });
});

// Check for required environment variables
const keyId = process.env.VITE_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!keyId || !keySecret) {
    console.error("CRITICAL ERROR: Razorpay API keys are missing.");
    console.error("Please create a .env file in the backend directory with RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.");
    process.exit(1);
}

if (!supabaseUrl || !supabaseKey) {
    console.warn("WARNING: Supabase URL or Key is missing. Donations will not be saved to database.");
}

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
});

// Initialize Supabase
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

console.log("Razorpay initialized with Key ID:", keyId);

// Helper to save donation to Supabase
async function saveDonationRecord(data) {
    if (!supabase) return;
    try {
        const { error } = await supabase.from('donations').insert([data]);
        if (error) console.error("Error saving donation to Supabase:", error);
        else console.log("Donation saved to Supabase:", data.payment_id || data.order_id);
    } catch (err) {
        console.error("Exception saving donation:", err);
    }
}

// Route to create a one-time order
app.post("/api/payment/order", async (req, res) => {
    try {
        const { amount, notes } = req.body;

        if (!amount) {
            return res.status(400).json({ error: "Amount is required" });
        }

        const options = {
            amount: amount * 100, // Amount in paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
            notes: notes || {}
        };

        const order = await razorpay.orders.create(options);

        // Optionally perform an initial save or log
        console.log("Order created:", order.id);

        res.json(order);
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({
            error: error.error?.description || error.message || "Something went wrong creating order",
            details: error
        });
    }
});

// Route to create a monthly subscription
app.post("/api/payment/subscription", async (req, res) => {
    try {
        const { amount, notes } = req.body;

        if (!amount) {
            return res.status(400).json({ error: "Amount is required" });
        }

        // 1. Create a Plan 
        // Note: In production you should check if a plan for this amount already exists to avoid clutter
        const planOptions = {
            period: "monthly",
            interval: 1,
            item: {
                name: `Monthly Donation of \u20B9${amount}`,
                amount: amount * 100, // Amount in paise
                currency: "INR",
                description: "Monthly donation to Gully Classes Foundation"
            },
        };

        const plan = await razorpay.plans.create(planOptions);

        // 2. Create a Subscription for that Plan
        const subscriptionOptions = {
            plan_id: plan.id,
            total_count: 120, // 10 years
            quantity: 1,
            customer_notify: 1,
            notes: notes || {}
        };

        const subscription = await razorpay.subscriptions.create(subscriptionOptions);

        res.json({
            subscription_id: subscription.id,
            key_id: keyId,
            plan_id: plan.id
        });

    } catch (error) {
        console.error("Error creating subscription:", error);
        res.status(500).json({
            error: error.error?.description || error.message || "Something went wrong creating subscription",
            details: error
        });
    }
});

// Route to verify payment (One-time and Subscription First Charge)
app.post("/api/payment/verify", async (req, res) => {
    try {
        const crypto = await import("crypto");
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            razorpay_subscription_id,
            amount, // Optional, passed from frontend for record keeping
            donor_details, // Passed from frontend
            is_zakat
        } = req.body;

        let expectedSignature;

        if (razorpay_subscription_id) {
            // Subscription verification
            const body = razorpay_payment_id + "|" + razorpay_subscription_id;
            expectedSignature = crypto.createHmac("sha256", keySecret)
                .update(body.toString())
                .digest("hex");
        } else {
            // One-time order verification
            const body = razorpay_order_id + "|" + razorpay_payment_id;
            expectedSignature = crypto.createHmac("sha256", keySecret)
                .update(body.toString())
                .digest("hex");
        }

        if (expectedSignature === razorpay_signature) {
            // Save to Supabase
            if (supabase && donor_details) {
                const donationData = {
                    payment_id: razorpay_payment_id,
                    order_id: razorpay_order_id || razorpay_subscription_id,
                    amount: amount,
                    currency: "INR",
                    status: "success",
                    payment_method: razorpay_subscription_id ? "subscription" : "one-time",
                    donor_name: donor_details.fullName,
                    donor_email: donor_details.email,
                    donor_phone: donor_details.phone,
                    donor_address: donor_details.address || "",
                    donor_pan: donor_details.pan || "",
                    is_zakat: !!is_zakat,
                    created_at: new Date().toISOString()
                };

                await saveDonationRecord(donationData);
            }

            res.json({ status: "success" });
        } else {
            res.status(400).json({ status: "failure", message: "Invalid Signature" });
        }
    } catch (error) {
        console.error("Payment verification failed:", error);
        res.status(500).json({ status: "error", message: error.message });
    }
});

// Safai Yatra Registration Endpoint
app.post("/api/safai-yatra-register", async (req, res) => {
    try {
        const { full_name, email, phone, location, day, message } = req.body;

        if (!full_name || !email || !phone || !location) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        if (!supabase) {
            return res.status(500).json({ error: "Database connection not initialized" });
        }

        console.log(`Processing registration for: ${full_name} (${location})`);

        // 1. Attempt insert into primary table
        const { error: primaryError } = await supabase
            .from("safai_yatra_registrations")
            .insert([{
                full_name,
                email,
                phone,
                location,
                day: day || null,
                message: message || null,
            }]);

        if (primaryError) {
            console.warn("Primary registration failed, trying fallback to volunteers table:", primaryError.message);

            // Fallback: Split full name for volunteers table
            const names = full_name.trim().split(/\s+/);
            const firstName = names[0] || "Volunteer";
            const lastName = names.length > 1 ? names.slice(1).join(" ") : "User";

            const { error: fallbackError } = await supabase
                .from("volunteers")
                .insert([{
                    first_name: firstName,
                    last_name: lastName,
                    email,
                    phone,
                    interest: `Safai Yatra: ${location} (Day ${day})`,
                    message: message || "Safai Yatra Volunteer Registration",
                    status: 'pending'
                }]);

            if (fallbackError) {
                console.error("Fallback registration also failed:", fallbackError);
                throw fallbackError;
            }

            console.log("Registration saved to volunteers table (fallback).");
            return res.json({
                success: true,
                message: "Registered successfully (fallback)",
                table: "volunteers"
            });
        }

        console.log("Registration saved to safai_yatra_registrations table (primary).");
        res.json({
            success: true,
            message: "Registered successfully",
            table: "safai_yatra_registrations"
        });

    } catch (error) {
        console.error("Safai Yatra registration error:", error);
        res.status(500).json({
            error: "Failed to process registration",
            details: error.message
        });
    }
});

// Safai Yatra registration count (registrations table + volunteers fallback)
app.get("/api/safai-yatra-stats", async (req, res) => {
    try {
        if (!supabase) {
            return res.status(500).json({ error: "Database connection not initialized" });
        }

        const [primary, fallback] = await Promise.all([
            supabase.from("safai_yatra_registrations").select("id", { count: "exact", head: true }),
            supabase.from("volunteers").select("id", { count: "exact", head: true }).ilike("interest", "%Safai Yatra%"),
        ]);

        if (primary.error) throw primary.error;
        if (fallback.error) throw fallback.error;

        const pCount = primary.count || 0;
        const fCount = fallback.count || 0;

        res.json({ success: true, total: pCount + fCount, primary: pCount, fallback: fCount });
    } catch (error) {
        console.error("Error fetching Safai Yatra stats:", error);
        res.status(500).json({ error: "Failed to fetch stats" });
    }
});

app.post("/api/send-email", async (req, res) => {
    try {
        const nodemailer = await import("nodemailer");
        const { to, subject, text, html } = req.body;

        if (!to || !subject || !text) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
            html,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent: " + info.response);
        res.json({ message: "Email sent successfully", info });

    } catch (error) {
        console.error("Error sending email:", error);
        res.status(500).json({ error: "Failed to send email", details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Backend Server is running on port ${PORT}`);
});
