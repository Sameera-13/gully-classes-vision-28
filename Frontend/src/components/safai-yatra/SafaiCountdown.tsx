import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeUnitProps {
    value: number;
    label: string;
    max: number;
    color: string;
    glowColor: string;
}

const TimeUnit = ({ value, label, max, color, glowColor }: TimeUnitProps) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const progress = circumference - (value / max) * circumference;

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="absolute w-full h-full -rotate-90">
                    <circle
                        cx="50%"
                        cy="50%"
                        r={radius}
                        className="fill-none stroke-white/5 stroke-[2]"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="50%"
                        cy="50%"
                        r={radius}
                        style={{ stroke: color }}
                        className="fill-none stroke-[5] transition-all duration-300"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ 
                            strokeDashoffset: progress,
                            filter: `drop-shadow(0 0 10px ${glowColor})`
                        }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                
                {/* Glowing Number */}
                <div className="text-3xl md:text-5xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] tabular-nums">
                    {value.toString().padStart(2, '0')}
                </div>

                {/* Sparkling dots */}
                <motion.div 
                    className="absolute w-2.5 h-2.5 bg-white rounded-full blur-[1px]"
                    animate={{
                        rotate: 360 * (value / max) - 90,
                        boxShadow: `0 0 15px ${color}`
                    }}
                    transition={{ duration: 0 }}
                    style={{
                        transformOrigin: "center",
                        translate: `0 -${radius}%`
                    }}
                />
            </div>
            <span 
                className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-300"
                style={{ color: label === 'Seconds' ? 'rgba(255,255,255,0.6)' : color }}
            >
                {label}
            </span>
        </div>
    );
};

const SafaiCountdown = () => {
    const targetDate = new Date("2026-04-12T07:00:00").getTime();
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            }
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft();

        return () => clearInterval(timer);
    }, []);

    // Color Palette
    const colors = {
        days: { hex: "#F5511E", glow: "rgba(245,81,30,0.7)" },     // Orange
        hours: { hex: "#38BDF8", glow: "rgba(56,189,248,0.7)" },    // Sky Blue (Vibrant)
        minutes: { hex: "#10B981", glow: "rgba(16,185,129,0.7)" },  // Green
        seconds: { hex: "#FFFFFF", glow: "rgba(255,255,255,0.7)" }  // White
    };

    return (
        <section className="relative py-24 overflow-hidden bg-[#0A1A3F]">
            {/* Background Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0E5496]/40 via-[#0A1A3F]/90 to-[#10B981]/5" />
            
            {/* Ambient secondary glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F5511E]/5 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#10B981]/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

            <div className="container-tight relative z-10 px-4 mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="inline-block px-5 py-2 bg-white/5 rounded-full text-xs font-black text-white border border-white/10 uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
                        Countdown to Impact
                    </span>
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
                        Safai Yatra <span className="text-[#F5511E]">Begins</span>
                    </h2>
                    <p className="text-white/40 font-medium max-w-2xl mx-auto text-lg leading-relaxed">
                        Ready to restore our coastlines? The movement starts in:
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-10 md:gap-20">
                    <TimeUnit 
                        value={timeLeft.days} 
                        label="Days" 
                        max={30} 
                        color={colors.days.hex} 
                        glowColor={colors.days.glow} 
                    />
                    <TimeUnit 
                        value={timeLeft.hours} 
                        label="Hours" 
                        max={24} 
                        color={colors.hours.hex} 
                        glowColor={colors.hours.glow} 
                    />
                    <TimeUnit 
                        value={timeLeft.minutes} 
                        label="Minutes" 
                        max={60} 
                        color={colors.minutes.hex} 
                        glowColor={colors.minutes.glow} 
                    />
                    <TimeUnit 
                        value={timeLeft.seconds} 
                        label="Seconds" 
                        max={60} 
                        color={colors.seconds.hex} 
                        glowColor={colors.seconds.glow} 
                    />
                </div>
            </div>
        </section>
    );
};

export default SafaiCountdown;
