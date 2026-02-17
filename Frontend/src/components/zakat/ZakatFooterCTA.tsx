import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export const ZakatFooterCTA = () => {
    return (
        <section className="py-24 bg-white text-center border-t border-slate-100">
            <div className="container px-4 mx-auto">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
                        Your Zakat. <br />
                        <span className="text-emerald-600">Their Tomorrow.</span>
                    </h2>
                    <p className="text-slate-600 text-xl mb-10 leading-relaxed">
                        Join hundreds of donors who are changing lives through Gully Classes Foundation.
                        Make your Zakat count today.
                    </p>
                    <Link to="/donate">
                        <Button
                            size="lg"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-12 py-8 text-xl font-bold shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Donate Zakat Now <Heart className="w-6 h-6 ml-2 fill-current" />
                        </Button>
                    </Link>
                    <div className="mt-8 pt-4 border-t border-slate-100 text-xs text-slate-300">
                        Deployment ID: v-20260217-1736
                    </div>
                </div>
            </div>
        </section>
    );
};
