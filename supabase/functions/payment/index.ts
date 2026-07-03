// Setup: npm install @supabase/supabase-js
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
    // 1. Handle CORS Preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders });
    }

    try {
        const timestamp = new Date().toISOString();
        console.log(`[${timestamp}] Request Received: ${req.method} ${req.url}`);

        // 2. Load and Validate Environment Variables
        const RAZORPAY_KEY = Deno.env.get("RAZORPAY_KEY_ID");
        const RAZORPAY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET");
        const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
        const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

        const missingVars = [];
        if (!RAZORPAY_KEY) missingVars.push("RAZORPAY_KEY_ID");
        if (!RAZORPAY_SECRET) missingVars.push("RAZORPAY_KEY_SECRET");
        if (!SUPABASE_URL) missingVars.push("SUPABASE_URL");
        if (!SUPABASE_SERVICE_ROLE_KEY) missingVars.push("SUPABASE_SERVICE_ROLE_KEY");

        if (missingVars.length > 0) {
            const errorMsg = `Server Configuration Error: Missing Secrets: ${missingVars.join(", ")}`;
            console.error(errorMsg);
            throw new Error(errorMsg);
        }

        // 3. Parse Request Body
        let body;
        try {
            body = await req.json();
        } catch (e) {
            console.error("Failed to parse JSON body:", e);
            throw new Error("Invalid JSON body");
        }

        const { action, ...payload } = body;
        console.log(`[${timestamp}] Action: ${action}`);

        // 4. Initialize Clients
        const RAZORPAY_AUTH = btoa(`${RAZORPAY_KEY}:${RAZORPAY_SECRET}`);
        const supabase = createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!);

        // 5. Build Handlers
        if (action === "create-order") {
            const { amount } = payload;
            console.log(`Creating Order: ${amount}`);

            const resp = await fetch("https://api.razorpay.com/v1/orders", {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${RAZORPAY_AUTH}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: Math.round(amount * 100), // Ensure integer paisa
                    currency: "INR",
                    receipt: "receipt_" + Math.random().toString(36).substring(7),
                    payment_capture: 1,
                    notes: {
                        is_zakat: payload.is_zakat || false,
                        purpose: payload.purpose || "General",
                        subtype: payload.subtype || null,
                        donor_name: payload.donor_name || "Unknown"
                    }
                })
            });

            const data = await resp.json();
            if (!resp.ok) {
                console.error("Razorpay API Error (Order):", JSON.stringify(data));
                return new Response(JSON.stringify({
                    error: data.error?.description || "Failed to create order",
                    code: data.error?.code
                }), {
                    status: resp.status,
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                });
            }

            return new Response(JSON.stringify(data), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
        }

        if (action === "create-subscription") {
            const { amount, frequency, notes, donor_details } = payload;
            console.log(`Creating Subscription for ${amount} (${frequency})...`);

            // 1. Create a Plan for this specific amount and frequency
            // Note: Creating a plan for every unique amount is fine for a few, 
            // but for a large-scale donation site, you might want to reuse plans.
            // For now, we'll create a plan to ensure the exact amount is captured.
            
            const planResp = await fetch("https://api.razorpay.com/v1/plans", {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${RAZORPAY_AUTH}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    period: frequency === "daily" ? "daily" : "monthly",
                    interval: 1,
                    item: {
                        name: `Donation Plan - ${frequency} - ₹${amount}`,
                        amount: Math.round(amount * 100),
                        currency: "INR",
                        description: `Recurring donation for Gully Classes Foundation`
                    }
                })
            });

            const planData = await planResp.json();
            if (!planResp.ok) {
                console.error("Razorpay Plan Creation Error:", JSON.stringify(planData));
                throw new Error(planData.error?.description || "Failed to create payment plan");
            }

            const plan_id = planData.id;

            // 2. Create the Subscription
            const subResp = await fetch("https://api.razorpay.com/v1/subscriptions", {
                method: "POST",
                headers: {
                    "Authorization": `Basic ${RAZORPAY_AUTH}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    plan_id: plan_id,
                    total_count: frequency === "daily" ? 365 : 120, // 1 year for daily, 10 years for monthly
                    quantity: 1,
                    customer_notify: 1,
                    notes: {
                        ...notes,
                        donor_name: donor_details?.fullName,
                        donor_email: donor_details?.email,
                        donor_phone: donor_details?.phone,
                        frequency: frequency
                    }
                })
            });

            const subData = await subResp.json();
            if (!subResp.ok) {
                console.error("Razorpay Subscription Error:", JSON.stringify(subData));
                return new Response(JSON.stringify({
                    error: subData.error?.description || "Failed to create subscription",
                    code: subData.error?.code
                }), {
                    status: subResp.status,
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                });
            }

            return new Response(JSON.stringify(subData), {
                headers: { ...corsHeaders, "Content-Type": "application/json" },
            });
        }

        if (action === "verify-payment") {
            console.log("Verifying Payment Signature...");
            const {
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
                razorpay_subscription_id,
                amount,
                donor_details,
                is_zakat,
                purpose
            } = payload;

            const body = razorpay_subscription_id
                ? `${razorpay_payment_id}|${razorpay_subscription_id}`
                : `${razorpay_order_id}|${razorpay_payment_id}`;
// ... (rest of signature logic)
// I'll just replace the whole section for clarity and to include the DB insert update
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

            // Convert buffer to hex string
            const expectedSignature = Array.from(new Uint8Array(signature))
                .map((b) => b.toString(16).padStart(2, "0"))
                .join("");

            if (expectedSignature === razorpay_signature) {
                console.log("Signature Valid. Inserting into DB...");

                if (donor_details) {
                    const { error } = await supabase.from('donations').insert({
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
                        purpose: purpose || (is_zakat ? "Zakat" : "General"),
                        subtype: donor_details.subtype || null,
                        notes: donor_details
                    });

                    if (error) {
                        console.error("Supabase DB Insert Error:", JSON.stringify(error, null, 2));
                        return new Response(JSON.stringify({
                            status: "success_but_db_failed",
                            message: "Payment received but DB save failed",
                            db_error: error
                        }), {
                            headers: { ...corsHeaders, "Content-Type": "application/json" },
                        });
                    } else {
                        console.log("DB Insert Success");
                        return new Response(JSON.stringify({ status: "success" }), {
                            headers: { ...corsHeaders, "Content-Type": "application/json" },
                        });
                    }
                } else {
                    return new Response(JSON.stringify({ status: "success" }), {
                        headers: { ...corsHeaders, "Content-Type": "application/json" },
                    });
                }
            } else {
                console.error(`Signature Mismatch: Expected ${expectedSignature}, Got ${razorpay_signature}`);
                return new Response(JSON.stringify({ status: "failure", message: "Invalid Signature" }), {
                    status: 400,
                    headers: { ...corsHeaders, "Content-Type": "application/json" },
                });
            }
        }

        throw new Error(`Unknown action: ${action}`);

    } catch (error: any) {
        console.error("Global Handler Error:", error.message);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }
});
