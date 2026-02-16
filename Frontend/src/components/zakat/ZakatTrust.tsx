import { ShieldCheck, FileCheck, Landmark, Receipt } from "lucide-react";

const trustItems = [
    {
        icon: Landmark,
        title: "Registered NGO",
        description: "Officially registered under Section 8 of the Companies Act."
    },
    {
        icon: ShieldCheck,
        title: "Shariah Compliant",
        description: "Zakat is distributed strictly to eligible beneficiaries (Asnaf)."
    },
    {
        icon: FileCheck,
        title: "Transparent Utilization",
        description: "Regular audits and reports available for public review."
    },
    {
        icon: Receipt,
        title: "Tax Benefits",
        description: "Donations are eligible for tax exemption under 80G."
    }
];

export const ZakatTrust = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container px-4 mx-auto">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {trustItems.map((item, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl bg-emerald-50/50 border border-emerald-50">
                                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-4 transition-transform hover:scale-110 duration-300">
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
