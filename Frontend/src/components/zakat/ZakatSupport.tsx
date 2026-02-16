import { Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ZakatSupport = () => {
    return (
        <section className="py-20 bg-emerald-900 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto bg-emerald-800/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-emerald-700/50 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold font-display mb-4">
                        Need Help Calculating Your Zakat?
                    </h2>
                    <p className="text-emerald-100 mb-10 text-lg">
                        Our team is available to assist you with your Zakat calculation and donation process.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6">
                        <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="bg-emerald-900/50 hover:bg-emerald-800 p-6 rounded-2xl border border-emerald-700/50 transition-all group flex flex-col items-center">
                            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                                <MessageCircle className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold mb-1">WhatsApp Us</h3>
                            <span className="text-sm text-emerald-200">+91 99999 99999</span>
                        </a>

                        <a href="mailto:support@gcfindia.in" className="bg-emerald-900/50 hover:bg-emerald-800 p-6 rounded-2xl border border-emerald-700/50 transition-all group flex flex-col items-center">
                            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold mb-1">Email Support</h3>
                            <span className="text-sm text-emerald-200">support@gcfindia.in</span>
                        </a>

                        <a href="tel:+919999999999" className="bg-emerald-900/50 hover:bg-emerald-800 p-6 rounded-2xl border border-emerald-700/50 transition-all group flex flex-col items-center">
                            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold mb-1">Call Us</h3>
                            <span className="text-sm text-emerald-200">+91 99999 99999</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
