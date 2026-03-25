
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

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
