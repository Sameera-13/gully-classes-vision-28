import { motion } from "framer-motion";
import { IndianRupee, ArrowDownCircle, CheckCircle2, TrendingUp, FileText } from 'lucide-react';

const data = [
    {
        name: "Total Income",
        amount: 528770,
        color: "hsl(215 80% 45%)",
        icon: <IndianRupee className="w-5 h-5 text-blue-600" />,
        description: "Official revenue & programmatic funding"
    },
    {
        name: "Total Expenses",
        amount: 486570,
        color: "hsl(0 84% 60%)",
        icon: <ArrowDownCircle className="w-5 h-5 text-red-600" />,
        description: "Programmatic impact & operational costs"
    },
    {
        name: "Remaining Balance",
        amount: 42200,
        color: "hsl(142 71% 45%)",
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
        description: "Surplus allocated for future expansion"
    }
];

export function FinancialOverview() {
    return (
        <div className="w-full max-w-6xl mx-auto py-16 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden bg-white/40 backdrop-blur-sm rounded-[2.5rem] p-8 md:p-16 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.03)] border border-white/60 text-center"
            >
                {/* Decorative Background Blobs */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

                <div className="relative z-10 mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest mb-6"
                    >
                        <TrendingUp className="w-3 h-3" />
                        Live Impact Dashboard
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-4 tracking-tight"
                    >
                        Financial Transparency Report
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-slate-500 font-medium text-sm max-w-2xl mx-auto font-sans"
                    >
                        We believe accountability is the bedrock of trust. View our core financial metrics for the current fiscal year (FY 2024-25).
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="mt-6 flex justify-center"
                    >
                        <button
                            onClick={() => document.getElementById('audit-reports')?.scrollIntoView({ behavior: 'smooth' })}
                            className="group flex items-center gap-2 px-6 py-2 rounded-full bg-white shadow-sm border border-slate-100 hover:border-primary/20 hover:shadow-md transition-all duration-300"
                        >
                            <FileText className="w-4 h-4 text-primary" />
                            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider group-hover:text-primary transition-colors">
                                View Previous Year Financial Reports
                            </span>
                            <ArrowDownCircle className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
                        </button>
                    </motion.div>
                </div>

                {/* Modern Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {data.map((item, idx) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + (idx * 0.1) }}
                            className="relative group p-8 rounded-3xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-slate-50 hover:border-primary/20 hover:shadow-xl transition-all duration-500 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                                {item.icon}
                            </div>
                            <div className="relative z-10">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 font-sans">{item.name}</p>
                                <p className="text-3xl font-bold font-display tracking-tight text-slate-900">
                                    ₹{item.amount.toLocaleString('en-IN')}
                                </p>
                            </div>
                            <div className="mt-6 flex items-center justify-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Verified Figure</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-between mt-8 pt-8 border-t border-slate-100 gap-4"
                >
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest font-sans italic">
                        * All values verified by Abdul Kareem & Associates (Chartered Accountants)
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-slate-200" />
                            ))}
                        </div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase">Trusted by 5,000+ Donors</p>
                    </div>
                </motion.div>
            </motion.div >
        </div >
    );
}
