import express from "express";
import Razorpay from "razorpay";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// Check for required environment variables
const keyId = process.env.VITE_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

if (!keyId || !keySecret) {
    console.error("CRITICAL ERROR: Razorpay API keys are missing.");
    console.error("Please create a .env file in the backend directory with RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.");
    process.exit(1);
}

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
});

console.log("Razorpay initialized with Key ID:", keyId);


// Route to create a one-time order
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
        res.status(500).json({
            error: error.error?.description || error.message || "Something went wrong creating order",
            details: error
        });
    }
});

// Route to create a monthly subscription
app.post("/api/payment/subscription", async (req, res) => {
    try {
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({ error: "Amount is required" });
        }

        // 1. Create a Plan (In production, you would handle this more dynamically or cache plans)
        // Note: Creating a plan every time is not ideal for production but works for checking functionality.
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
            total_count: 120, // Max cycles (e.g., 10 years)
            quantity: 1,
            customer_notify: 1,
        };

        const subscription = await razorpay.subscriptions.create(subscriptionOptions);

        res.json({
            subscription_id: subscription.id,
            key_id: keyId
        });

    } catch (error) {
        console.error("Error creating subscription:", error);
        res.status(500).json({
            error: error.error?.description || error.message || "Something went wrong creating subscription",
            details: error
        });
    }
});

// Route to verify payment
app.post("/api/payment/verify", async (req, res) => {
    try {
        const crypto = await import("crypto");
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto.createHmac("sha256", keySecret)
            .update(body.toString())
            .digest("hex");

        if (expectedSignature === razorpay_signature) {
            res.json({ status: "success" });
        } else {
            res.status(400).json({ status: "failure" });
        }
    } catch (error) {
        console.error("Payment verification failed:", error);
        res.status(500).json({ status: "error", message: error.message });
    }
});

// Email sending endpoint
app.post("/api/send-email", async (req, res) => {
    try {
        const nodemailer = await import("nodemailer");
        const { to, subject, text, html } = req.body;

        if (!to || !subject || !text) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail", // Or your SMTP service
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
