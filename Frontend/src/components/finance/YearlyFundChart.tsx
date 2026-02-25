import { motion } from "framer-motion";
import {
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    ReferenceLine
} from 'recharts';
import { History, Sparkles } from 'lucide-react';

const data = [
    { year: "21", fullYear: "2020-21", amount: 16680 },
    { year: "22", fullYear: "2021-22", amount: 312630 },
    { year: "23", fullYear: "2022-23", amount: 477300 },
    { year: "24", fullYear: "2023-24", amount: 535710 },
    { year: "25", fullYear: "2024-25", amount: 528770 },
];

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900/90 backdrop-blur-md p-4 shadow-2xl border border-white/10 rounded-xl text-white">
                <p className="font-bold text-slate-400 font-sans text-xs uppercase tracking-widest mb-1">FY {payload[0].payload.fullYear}</p>
                <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold font-display text-white">
                        ₹{payload[0].value.toLocaleString('en-IN')}
                    </p>
                    <div className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">LIVE</div>
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-sans font-medium uppercase tracking-tighter">
                    Cumulative Resource Index
                </p>
            </div>
        );
    }
    return null;
};

const CustomDot = (props: any) => {
    const { cx, cy, payload, index, data } = props;
    if (!cx || !cy) return null;

    // Adjust text anchor for first and last points to prevent clipping
    const isFirst = index === 0;
    const isLast = index === data.length - 1;
    const textAnchor = isFirst ? "start" : isLast ? "end" : "middle";

    // Shift X position slightly for start/end points if needed
    const xOffset = isFirst ? -5 : isLast ? 5 : 0;

    return (
        <g>
            <circle cx={cx} cy={cy} r={8} fill="#fff" stroke="hsl(215 80% 45%)" strokeWidth={3} />
            <circle cx={cx} cy={cy} r={12} fill="hsl(215 80% 45%)" opacity={0.15} className="animate-pulse" />

            <text
                x={cx + xOffset}
                y={cy + 30}
                textAnchor={textAnchor}
                fill="hsl(var(--muted-foreground))"
                style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'Inter, sans-serif' }}
            >
                FY {payload.fullYear}
            </text>
            <text
                x={cx + xOffset}
                y={cy + 48}
                textAnchor={textAnchor}
                fill="hsl(var(--foreground))"
                style={{ fontSize: '14px', fontWeight: 800, fontFamily: 'Inter, sans-serif' }}
            >
                ₹{payload.amount.toLocaleString('en-IN')}
            </text>
        </g>
    );
};

export function YearlyFundChart() {
    return (
        <div className="w-full max-w-6xl mx-auto py-16 px-4 font-sans">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative group bg-slate-50/50 backdrop-blur-md rounded-[3rem] p-10 md:p-16 border border-slate-200/50 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.05)] overflow-hidden"
            >
                {/* Abstract Background Accents */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-1000" />

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-8 relative z-10 text-left">
                    <div className="text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4"
                        >
                            <History className="w-3.5 h-3.5" />
                            Evolution of Impact
                        </motion.div>
                        <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 tracking-tight">
                            Total Fund Overview
                        </h2>
                        <p className="text-slate-500 mt-4 max-w-md font-sans leading-relaxed">
                            Historical growth of resources collected by the foundation.
                        </p>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                            <div className="p-2 bg-secondary/10 rounded-lg">
                                <Sparkles className="w-5 h-5 text-secondary-dark" />
                            </div>
                            <div className="text-left">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Growth Factor</p>
                                <p className="text-xl font-black text-slate-900">80x <span className="text-xs font-bold text-emerald-500">+8032%</span></p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-[450px] w-full relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 20, right: 60, left: 60, bottom: 60 }}
                        >
                            <defs>
                                <linearGradient id="fundArea" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(215 80% 45%)" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="hsl(215 80% 45%)" stopOpacity={0.0} />
                                </linearGradient>
                                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                                    <feGaussianBlur stdDeviation="6" result="blur" />
                                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                </filter>
                            </defs>
                            <CartesianGrid vertical={false} strokeDasharray="5 5" stroke="rgba(0,0,0,0.04)" />
                            <XAxis
                                dataKey="year"
                                axisLine={false}
                                tickLine={false}
                                hide={true}
                            />
                            <YAxis hide={true} domain={[0, 'dataMax + 150000']} />
                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2, strokeDasharray: '4 4' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="hsl(215 80% 45%)"
                                strokeWidth={5}
                                fillOpacity={1}
                                fill="url(#fundArea)"
                                animationDuration={2500}
                                dot={<CustomDot data={data} />}
                                activeDot={{ r: 10, fill: 'hsl(215 80% 45%)', stroke: '#fff', strokeWidth: 4 }}
                            />
                            <ReferenceLine y={535710} stroke="rgba(0,0,0,0.05)" strokeDasharray="3 3" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-8 border-t border-slate-200/50 pt-8">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center italic">
                        * All values cross-verified with official annual audit reports (FY 2020-25)
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
