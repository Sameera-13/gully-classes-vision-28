export const IslamicPatternBackground = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-slate-950">
            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1553913861-c0fddf26bc9b?q=80&w=2070&auto=format&fit=crop"
                alt="Mosque at Night Background"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
            />

            {/* Deep Background Gradient for blending */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-950/40 via-slate-950/80 to-slate-950" />

            {/* Geometric Pattern Overlay - Optional, keeping it subtle for texture or removing if requested. User said "Upload this image", implying replacement. I will remove the SVG pattern but keep a subtle gradient. */}

            {/* Ambient Lighting / Glows */}
            <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-emerald-700/20 rounded-full blur-[100px] mix-blend-screen" />
            <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-teal-800/20 rounded-full blur-[100px] mix-blend-screen" />

            {/* Vignette for Focus */}
            <div className="absolute inset-0 bg-[radial-gradient(transparent,rgba(2,6,23,0.8))]" />
        </div>
    );
};
