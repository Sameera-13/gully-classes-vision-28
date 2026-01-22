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
        res.status(500).json({ error: "Something went wrong" });
    }
});

// Route to create a monthly subscription
app.post("/api/payment/subscription", async (req, res) => {
    try {
        const { amount } = req.body;

        if (!amount) {
            return res.status(400).json({ error: "Amount is required" });
        }

        // 1. Create a Plan (In production, you should cache plan IDs for common amounts)
        // We create a monthly plan for the specific amount
        const planOptions = {
            period: "monthly",
            interval: 1,
            item: {
                name: `Monthly Donation of ₹${amount}`,
                amount: amount * 100, // Amount in paise
                currency: "INR",
                description: "Monthly donation to Gully Classes Foundation"
            },
        };

        const plan = await razorpay.plans.create(planOptions);

        // 2. Create a Subscription for that Plan
        const subscriptionOptions = {
            plan_id: plan.id,
            total_count: 120, // Max cycles (e.g., 10 years), or fewer
            quantity: 1,
            customer_notify: 1,
        };

        const subscription = await razorpay.subscriptions.create(subscriptionOptions);

        res.json({
            subscription_id: subscription.id,
            key_id: process.env.VITE_RAZORPAY_KEY_ID
        });

    } catch (error) {
        console.error("Error creating subscription:", error);
        res.status(500).json({ error: "Something went wrong creating subscription" });
    }
});

// Route to verify payment (optional but recommended)
app.post("/api/payment/verify", async (req, res) => {
    const crypto = await import("crypto");
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest("hex");

    if (expectedSignature === razorpay_signature) {
        res.json({ status: "success" });
    } else {
        res.status(400).json({ status: "failure" });
    }
});

app.listen(PORT, () => {
    console.log(`Backend Server is running on port ${PORT}`);
});
