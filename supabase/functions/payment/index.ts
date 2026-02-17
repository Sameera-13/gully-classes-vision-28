import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import { crypto } from "https://deno.land/std@0.177.0/crypto/mod.ts";

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const RAZORPAY_KEY = Deno.env.get("RAZORPAY_KEY_ID") ?? "";
const RAZORPAY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET") ?? "";
const RAZORPAY_AUTH = btoa(`${RAZORPAY_KEY}:${RAZORPAY_SECRET}`);

serve(async (req) => {
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    try {
        const { action, ...payload } = await req.json();

        const supabase = createClient(
            Deno.env.get("SUPABASE_URL") ?? "",
            Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
        );

        if (action === "create-order") {
            const { amount } = payload;

            const resp = await fetch("https://api.razorpay.com/v1/orders", {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${RAZORPAY_AUTH}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: amount * 100, // paisa
                    currency: "INR",
                    receipt: "receipt_" + Math.random().toString(36).substring(7),
                })
            });

            const order = await resp.json();
            if (!resp.ok) throw new Error(order.error?.description || "Failed to create order");

            return new Response(JSON.stringify(order), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
        }

        if (action === "create-subscription") {
            const { plan_id, total_count, quantity, customer_notify, notes } = payload;

            const resp = await fetch("https://api.razorpay.com/v1/subscriptions", {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${RAZORPAY_AUTH}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    plan_id: plan_id || "plan_PkyKvLH1C2iD2K",
                    total_count: total_count || 12,
                    quantity: quantity || 1,
                    customer_notify: customer_notify || 1,
                    notes: notes
                })
            });

            const subscription = await resp.json();
            if (!resp.ok) throw new Error(subscription.error?.description || "Failed to create subscription");

            return new Response(JSON.stringify(subscription), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
        }

        if (action === "verify-payment") {
            const {
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
                razorpay_subscription_id,
                amount,
                donor_details,
                is_zakat
            } = payload;

            // Verify Signature
            let body = "";
            if (razorpay_subscription_id) {
                body = razorpay_payment_id + "|" + razorpay_subscription_id;
            } else {
                body = razorpay_order_id + "|" + razorpay_payment_id;
            }

            const encoder = new TextEncoder();
            const keyData = encoder.encode(RAZORPAY_SECRET);
            const key = await crypto.subtle.importKey(
                "raw",
                keyData,
                { name: "HMAC", hash: "SHA-256" },
                false,
                ["sign"]
            );
            const signature = await crypto.subtle.sign(
                "HMAC",
                key,
                encoder.encode(body)
            );
            const expectedSignature = Array.from(new Uint8Array(signature))
                .map((b) => b.toString(16).padStart(2, "0"))
                .join("");

            if (expectedSignature === razorpay_signature) {
                // Save to Supabase
                if (donor_details) {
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
                        // created_at is auto
                        notes: donor_details // save full details in notes just in case
                    };

                    const { error } = await supabase.from('donations').insert(donationData);
                    if (error) {
                        console.error("Supabase Insert Error:", error);
                        // We don't fail the request if DB insert fails, but it's bad. 
                        // Ideally we should maybe return error or retry. 
                        // For now, let's just log it. 
                        // Actually, if we fail to save, we should probably tell the frontend.
                        throw error;
                    }
                }
                return new Response(JSON.stringify({ status: "success" }), {
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                });
            } else {
                return new Response(JSON.stringify({ status: "failure", message: "Invalid Signature" }), {
                    status: 400,
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                });
            }
        }

        return new Response(JSON.stringify({ error: "Invalid action" }), {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });

    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }
})
