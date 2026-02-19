import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CreditCard, Smartphone, Banknote, ShieldCheck, Lock } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { getApiUrl } from "@/lib/api";
import { supabase } from "@/lib/supabase";

const PRESET_AMOUNTS = [500, 1000, 2500, 5000];

export const ZakatDonationModule = () => {
    const [amount, setAmount] = useState<number | string>(2500);
    const [paymentMethod, setPaymentMethod] = useState("Card");
    const [donorDetails, setDonorDetails] = useState({ name: "", email: "", phone: "" });

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleDonate = async () => {
        const donationAmount = typeof amount === 'string' ? parseInt(amount || '0') : amount;

        if (!donationAmount || isNaN(donationAmount) || donationAmount <= 0) {
            toast.error("Please enter a valid amount");
            return;
        }

        if (!donorDetails.name || !donorDetails.email || !donorDetails.phone) {
            toast.error("Please fill in your details (Name, Email, Phone)");
            return;
        }

        const res = await loadRazorpayScript();

        if (!res) {
            toast.error("Razorpay SDK failed to load. Are you online?");
            return;
        }



        // ...

        try {
            const { data: order, error: orderError } = await supabase.functions.invoke('payment', {
                body: {
                    action: 'create-order',
                    amount: donationAmount
                }
            });

            if (orderError || !order) {
                throw new Error(orderError?.message || "Failed to create order");
            }

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "Gully Classes Foundation",
                description: "زكاة Donation",
                image: "https://www.gcfindia.in/logo.png",
                order_id: order.id,
                handler: async function (response: any) {
                    try {
                        const { data: verifyData, error: verifyError } = await supabase.functions.invoke('payment', {
                            body: {
                                action: 'verify-payment',
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                                amount: donationAmount,
                                is_zakat: true,
                                donor_details: {
                                    fullName: donorDetails.name,
                                    email: donorDetails.email,
                                    phone: donorDetails.phone
                                }
                            }
                        });


                        if (verifyError || verifyData?.status !== "success") {
                            throw new Error("Payment verification failed");
                        }

                        toast.success(`زكاة Received! JazakAllah Khair.`, {
                            description: `Payment ID: ${response.razorpay_payment_id}`
                        });
                        setAmount(2500);
                    } catch (err) {
                        console.error(err);
                        toast.error("Payment verification failed");
                    }
                },
                prefill: {
                    name: "",
                    email: "",
                    contact: "",
                },
                theme: {
                    color: "#059669",
                },
            };

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.open();

        } catch (error: any) {
            console.error("Payment Error:", error);
            toast.error(`Payment Error: ${error.message || "Unknown error occurred"}`);
        }
    };

    return (
        <section id="donation-module" className="py-24 bg-white relative overflow-hidden">
            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden">
                        <div className="p-8 md:p-12">
                            <div className="text-center mb-10">
                                <h2 className="text-3xl font-bold font-display text-slate-900 mb-2">
                                    Fulfill Your زكاة Obligation
                                </h2>
                                <p className="text-slate-500">
                                    Calculate and donate your زكاة securely to reach those who need it most.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-12 gap-10">
                                {/* Amount Selection */}
                                <div className="md:col-span-7 space-y-6">
                                    <label className="block text-sm font-medium text-slate-700 mb-2 uppercase tracking-wide">
                                        Select Amount
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {PRESET_AMOUNTS.map((preset) => (
                                            <button
                                                key={preset}
                                                onClick={() => setAmount(preset)}
                                                className={`py-4 px-4 rounded-xl border-2 text-lg font-bold transition-all duration-200 ${amount === preset
                                                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                                                    : "border-slate-100 bg-white text-slate-600 hover:border-emerald-200"
                                                    }`}
                                            >
                                                ₹{preset.toLocaleString()}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <span className="text-slate-400 font-bold text-xl">₹</span>
                                        </div>
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            placeholder="Enter Custom Amount"
                                            className="block w-full pl-10 pr-4 py-4 rounded-xl border-2 border-slate-100 focus:border-emerald-500 focus:ring-0 text-lg font-bold text-slate-900 placeholder-slate-300 transition-colors"
                                        />
                                    </div>
                                </div>

                                {/* Payment Method & Action */}
                                <div className="md:col-span-5 flex flex-col justify-between space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-3 uppercase tracking-wide">
                                            Payment Method
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {[{ id: "Card", icon: CreditCard }, { id: "UPI", icon: Smartphone }, { id: "NetBanking", icon: Banknote }].map((m) => (
                                                <button
                                                    key={m.id}
                                                    onClick={() => setPaymentMethod(m.id)}
                                                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${paymentMethod === m.id
                                                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                                        : "border-slate-100 hover:border-emerald-200 text-slate-400 hover:text-emerald-600"
                                                        }`}
                                                >
                                                    <m.icon size={20} className="mb-1.5" />
                                                    <span className="text-[10px] font-bold uppercase">{m.id}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Full Name *"
                                            value={donorDetails.name}
                                            onChange={(e) => setDonorDetails({ ...donorDetails, name: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-0 text-sm outline-none"
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email Address *"
                                            value={donorDetails.email}
                                            onChange={(e) => setDonorDetails({ ...donorDetails, email: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-0 text-sm outline-none"
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Phone Number *"
                                            value={donorDetails.phone}
                                            onChange={(e) => setDonorDetails({ ...donorDetails, phone: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-0 text-sm outline-none"
                                        />
                                    </div>

                                    <div className="space-y-4 pt-2">
                                        <Button
                                            onClick={handleDonate}
                                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-8 text-xl shadow-xl hover:shadow-emerald-500/20 transition-all rounded-xl"
                                        >
                                            Donate Securely
                                        </Button>

                                        <div className="flex items-center justify-center gap-3 text-xs text-slate-400 font-medium">
                                            <span className="flex items-center gap-1">
                                                <Lock className="w-3 h-3" /> 256-bit SSL Encrypted
                                            </span>
                                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                                            <span className="flex items-center gap-1">
                                                <ShieldCheck className="w-3 h-3" /> 100% Secure
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Trust Bar */}
                        <div className="bg-slate-50 border-t border-slate-100 p-4 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-500 font-medium">
                            <span>✔ Registered NGO</span>
                            <span>✔ Tax Deductible</span>
                            <span>✔ 100% Utilization Policy</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
