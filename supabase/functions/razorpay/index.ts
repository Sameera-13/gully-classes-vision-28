import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import Razorpay from "npm:razorpay@2.9.2";
import { createHmac } from "https://deno.land/std@0.177.0/node/crypto.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
    // Handle CORS preflight request
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    try {
        const RAZORPAY_KEY_ID = Deno.env.get("RAZORPAY_KEY_ID");
        const RAZORPAY_KEY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET");

        if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
            throw new Error("Razorpay keys are missing in Supabase Secrets.");
        }

        const razorpay = new Razorpay({
            key_id: RAZORPAY_KEY_ID,
            key_secret: RAZORPAY_KEY_SECRET,
        });

        const { action, amount, razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

        if (action === "create_order") {
            if (!amount) throw new Error("Amount is required for order creation");

            const options = {
                amount: amount * 100, // Amount in paise
                currency: "INR",
                receipt: `receipt_${Date.now()}`,
            };

            const order = await razorpay.orders.create(options);
            return new Response(JSON.stringify(order), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
                status: 200,
            });
        }

        if (action === "create_subscription") {
            if (!amount) throw new Error("Amount is required for subscription");

            // Create a Plan
            const planOptions = {
                period: "monthly",
                interval: 1,
                item: {
                    name: `Monthly Donation of ₹${amount}`,
                    amount: amount * 100,
                    currency: "INR",
                    description: "Monthly donation to Gully Classes Foundation",
                },
            };

            const plan = await razorpay.plans.create(planOptions);

            // Create a Subscription
            const subscriptionOptions = {
                plan_id: plan.id,
                total_count: 120, // 10 years
                quantity: 1,
                customer_notify: 1,
            };

            const subscription = await razorpay.subscriptions.create(subscriptionOptions);

            return new Response(JSON.stringify({
                subscription_id: subscription.id,
                key_id: RAZORPAY_KEY_ID
            }), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
                status: 200,
            });
        }

        if (action === "verify_payment") {
            if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
                throw new Error("Missing verification parameters");
            }

            const body = razorpay_order_id + "|" + razorpay_payment_id;

            // Verify Signature manually using crypto
            const hmac = createHmac("sha256", RAZORPAY_KEY_SECRET);
            hmac.update(body);
            const generated_signature = hmac.digest("hex");

            if (generated_signature === razorpay_signature) {

                // Initialize Supabase Client
                const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
                const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
                const supabase = createClient(supabaseUrl, supabaseServiceKey);

                // Insert into donations table
                // Note: In a real app, you might want to fetch amount/notes from the order first or pass them in req.body
                const { error: dbError } = await supabase.from('donations').insert({
                    payment_id: razorpay_payment_id,
                    order_id: razorpay_order_id,
                    status: 'success',
                    payment_method: 'razorpay',
                    // For now, we are blindly storing. Ideally, we pass metadata.
                });

                if (dbError) {
                    console.error("Database Insert Error:", dbError);
                }

                return new Response(JSON.stringify({ status: "success" }), {
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                    status: 200,
                });
            } else {
                return new Response(JSON.stringify({ status: "failure", message: "Signature mismatch" }), {
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                    status: 400,
                });
            }
        }

        throw new Error(`Invalid action: ${action}`);

    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
            status: 400,
        });
    }
});
