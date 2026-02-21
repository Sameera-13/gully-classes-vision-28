export const IslamicPatternBackground = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-emerald-950">
            {/* Base Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-950 via-emerald-950/95 to-emerald-950" />

            {/* Custom SVG Geometric Pattern (Islamic Star) */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2310b981' fill-opacity='0.4' fill-rule='evenodd'%3E%3Cpath d='M40 0l4.31 9.51L53.18 1.48l3.19 10.12 10.35-2.3L62.59 18.6l10.59 1.15-7.3 7.82 9.04 5.61-9.69 4.31 5.38 9.17-10.12-3.19 2.3 10.35-9.3-4.13-1.15 10.59-7.82-7.3-5.61 9.04-4.31-9.69-9.17 5.38 3.19-10.12-10.35 2.3 4.13-9.3-10.59-1.15 7.3-7.82-9.04-5.61 9.69-4.31-5.38-9.17 10.12 3.19-2.3-10.35 9.3 4.13 1.15-10.59 7.82 7.3 5.61-9.04 4.31 9.69 9.17-5.38-3.19 10.12 10.35-2.3-4.13 9.3 10.59 1.15-7.3 7.82 9.04 5.61-9.69 4.31 5.38 9.17-10.12-3.19 2.3 10.35-9.3-4.13-1.15 10.59-7.82-7.3-5.61 9.04z' /%3E%3C/g%3E%3C/svg%3E")`,
                    backgroundSize: '80px 80px'
                }}
            />

            {/* Ambient Lighting / Glows */}
            <div className="absolute top-[-10%] left-[20%] w-[800px] h-[800px] bg-emerald-700/30 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
            <div className="absolute bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-teal-800/20 rounded-full blur-[120px] mix-blend-screen" />

            {/* Vignette for cinematic focus */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.7)_100%)]" />
        </div>
    );
};
