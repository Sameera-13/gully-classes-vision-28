import { motion } from "framer-motion";
import {
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    LabelList,
    ComposedChart,
    Line
} from 'recharts';
import { IndianRupee, ArrowDownCircle, CheckCircle2, TrendingUp, FileText } from 'lucide-react';

const data = [
    {
        name: "Total Income",
        amount: 528770,
        color: "hsl(215 80% 45%)",
        gradientId: "incomeGradient",
        icon: <IndianRupee className="w-5 h-5 text-blue-600" />,
        description: "Official revenue & programmatic funding"
    },
    {
        name: "Total Expenses",
        amount: 486570,
        color: "hsl(0 84% 60%)",
        gradientId: "expenseGradient",
        icon: <ArrowDownCircle className="w-5 h-5 text-red-600" />,
        description: "Programmatic impact & operational costs"
    },
    {
        name: "Remaining Balance",
        amount: 42200,
        color: "hsl(142 71% 45%)",
        gradientId: "balanceGradient",
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
        description: "Surplus allocated for future expansion"
    }
];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const item = payload[0].payload;
        return (
            <div className="bg-white/90 backdrop-blur-xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20 rounded-2xl animate-in fade-in zoom-in duration-300">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-slate-50 rounded-lg">
                        {item.icon}
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 font-sans text-sm">{item.name}</p>
                        <p className="text-xs text-slate-500 font-sans">{item.description}</p>
                    </div>
                </div>
                <div className="h-px bg-slate-100 my-3" />
                <p className="text-2xl font-bold font-display text-primary">
                    ₹{item.amount.toLocaleString('en-IN')}
                </p>
            </div>
        );
    }
    return null;
};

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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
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

                {/* Premium Chart Section */}
                <div className="h-[450px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart
                            data={data}
                            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                        >
                            <defs>
                                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(215 80% 45%)" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="hsl(215 80% 60%)" stopOpacity={0.4} />
                                </linearGradient>
                                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(0 84% 60%)" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="hsl(0 84% 75%)" stopOpacity={0.4} />
                                </linearGradient>
                                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(142 71% 45%)" stopOpacity={0.9} />
                                    <stop offset="100%" stopColor="hsl(142 71% 60%)" stopOpacity={0.4} />
                                </linearGradient>
                            </defs>

                            <CartesianGrid vertical={false} strokeDasharray="10 10" stroke="hsl(var(--muted)/0.3)" />

                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 13, fontWeight: 700, fontFamily: 'Inter, sans-serif' }}
                                dy={15}
                            />

                            <YAxis hide={true} />

                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{ fill: 'rgba(0,0,0,0.02)', radius: 12 }}
                            />

                            <Line
                                type="monotone"
                                dataKey="amount"
                                stroke="hsl(var(--primary))"
                                strokeWidth={3}
                                dot={{ r: 6, fill: '#fff', stroke: 'hsl(var(--primary))', strokeWidth: 3 }}
                                activeDot={{ r: 8, strokeWidth: 4, stroke: 'white' }}
                                strokeDasharray="3 6"
                                opacity={0.3}
                                animationDuration={2000}
                            />

                            <Bar
                                dataKey="amount"
                                radius={[16, 16, 16, 16]}
                                barSize={65}
                                animationBegin={400}
                                animationDuration={1500}
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={`url(#${entry.gradientId})`}
                                        className="hover:saturate-150 transition-all duration-500"
                                    />
                                ))}
                                <LabelList
                                    dataKey="amount"
                                    position="top"
                                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                                    style={{
                                        fill: 'hsl(var(--foreground))',
                                        fontSize: '15px',
                                        fontWeight: 800,
                                        fontFamily: 'Inter, sans-serif'
                                    }}
                                    offset={25}
                                />
                            </Bar>
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-between mt-16 pt-8 border-t border-slate-100 gap-4"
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
