import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Lock, ShieldCheck, Smartphone, CreditCard, Banknote } from "lucide-react";
import { toast } from "sonner";
import { getApiUrl } from "@/lib/api";
import { supabase } from "@/lib/supabase";

interface DonationSidebarProps {
    selectedAmount: number | null;
    onAmountChange: (amount: number | null) => void;
}

export const DonationSidebar = ({ selectedAmount, onAmountChange }: DonationSidebarProps) => {
    const [customAmount, setCustomAmount] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("Card");

    // Sync custom amount when selectedAmount changes from parent
    useEffect(() => {
        if (selectedAmount) {
            setCustomAmount(selectedAmount.toString());
        }
    }, [selectedAmount]);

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
        const amount = parseInt(customAmount);

        if (!amount || isNaN(amount) || amount <= 0) {
            toast.error("Please enter a valid amount");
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
                    amount: amount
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
                description: "Zakat Donation",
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
                                amount: amount,
                                is_zakat: true
                            }
                        });


                        if (verifyError || verifyData?.status !== "success") {
                            throw new Error("Payment verification failed");
                        }

                        toast.success(`Zakat Received! Payment ID: ${response.razorpay_payment_id}`);
                        // Optional: Redirect to a success page or clear form
                        onAmountChange(null);
                        setCustomAmount("");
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
                    color: "#059669", // Emerald 600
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
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-emerald-100 sticky top-24">
            <div className="flex items-center gap-2 mb-6">
                <Heart className="text-emerald-500 fill-emerald-500 animate-pulse" />
                <h3 className="text-xl font-bold text-emerald-950 font-display">Give Zakat</h3>
            </div>

            <div className="space-y-4 mb-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Amount (₹)
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                        <input
                            type="number"
                            value={customAmount}
                            onChange={(e) => {
                                setCustomAmount(e.target.value);
                                const val = parseInt(e.target.value);
                                if (!isNaN(val)) onAmountChange(val);
                            }}
                            placeholder="Enter Amount"
                            className="w-full pl-8 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none font-bold text-lg text-emerald-900 placeholder:text-slate-300"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    {[500, 2500, 5000, 10000].map(amt => (
                        <button
                            key={amt}
                            onClick={() => {
                                setCustomAmount(amt.toString());
                                onAmountChange(amt);
                            }}
                            className="py-2 px-3 text-sm font-medium rounded-lg border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-slate-600 transition-all"
                        >
                            ₹{amt.toLocaleString()}
                        </button>
                    ))}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Payment Method
                    </label>
                    <div className="flex gap-2">
                        {[{ id: "Card", icon: CreditCard }, { id: "UPI", icon: Smartphone }, { id: "NetBanking", icon: Banknote }].map((m) => (
                            <button
                                key={m.id}
                                onClick={() => setPaymentMethod(m.id)}
                                className={`flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${paymentMethod === m.id
                                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                    : "border-slate-200 hover:border-emerald-200 text-slate-500"
                                    }`}
                            >
                                <m.icon size={20} className="mb-1" />
                                <span className="text-xs font-medium">{m.id}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <Button
                onClick={handleDonate}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-6 text-lg shadow-lg hover:shadow-emerald-500/25 transition-all rounded-xl"
            >
                Donate ₹{customAmount || "0"} Now
            </Button>

            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Secure SSL Payment</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Lock className="w-4 h-4 text-emerald-500" />
                    <span>100% Secure & Encrypted</span>
                </div>
            </div>
        </div>
    );
};
