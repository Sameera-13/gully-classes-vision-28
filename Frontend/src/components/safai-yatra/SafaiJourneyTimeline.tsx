import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { safaiJourneyData } from "@/data/safaiJourneyData";

/*
  ╔══════════════════════════════════════════════════════════╗
  ║  MATHEMATICALLY LOCKED LAYOUT — DO NOT MODIFY VALUES    ║
  ╠══════════════════════════════════════════════════════════╣
  ║                                                          ║
  ║  CARD HEIGHT:  295px  (fixed, non-negotiable)            ║
  ║  ANCHOR Y:     148px from card top (exact 50% center)    ║
  ║  ROW GAP:      70px   (flex gap between grid rows)       ║
  ║  CARD PAD:     28px   (pt-7 / pb-7)                      ║
  ║  ROAD WIDTH:   18px                                      ║
  ║  COLUMNS:      5      (lg:grid-cols-5)                   ║
  ║  COL GAP:      44px   (gap-x-[44px])                     ║
  ║  PADDING X:    40px   (md:px-10)                         ║
  ║  FLEX PAD:     12px   (pt-3 / pb-3)                      ║
  ║  CONTAINER:    1500px max-width                          ║
  ║                                                          ║
  ║  ROW STRIDE:     295 + 70 = 365px                        ║
  ║                                                          ║
  ║  COLUMN X CENTERS:                                       ║
  ║    C1: 164  |  C2: 457  |  C3: 750  |  C4: 1043  |  C5: 1336 ║
  ║                                                          ║
  ║  ROW ANCHOR Y (12 + rowIdx × 365 + 148):                 ║
  ║    R1: 160  |  R2: 525  |  R3: 890  |  R4: 1255  |  R5: 1620 ║
  ║                                                          ║
  ║  VIEWBOX:  0 0 1500 1779                                 ║
  ║  TOTAL H:  12 + 5×295 + 4×70 + 12 = 1779px              ║
  ║                                                          ║
  ╚══════════════════════════════════════════════════════════╝
*/

// ── CONSTANTS ─────────────────────────────────────────────
const CARD_H = 295;
const ANCHOR_Y_OFFSET = 148; // exact 50% vertical center
const ROW_GAP = 70;
const FLEX_PAD = 12;
const ROAD_W = 18;
const VB_W = 1500;
const VB_H = FLEX_PAD + 5 * CARD_H + 4 * ROW_GAP + FLEX_PAD; // 1779

// Column X centers
const CX = [164, 457, 750, 1043, 1336] as const;

// Row anchor Y positions
const RY = [
    FLEX_PAD + ANCHOR_Y_OFFSET,                                  // R1: 160
    FLEX_PAD + 1 * (CARD_H + ROW_GAP) + ANCHOR_Y_OFFSET,        // R2: 525
    FLEX_PAD + 2 * (CARD_H + ROW_GAP) + ANCHOR_Y_OFFSET,        // R3: 890
    FLEX_PAD + 3 * (CARD_H + ROW_GAP) + ANCHOR_Y_OFFSET,        // R4: 1255
    FLEX_PAD + 4 * (CARD_H + ROW_GAP) + ANCHOR_Y_OFFSET,        // R5: 1620
] as const;

const CURVE_EXT = 200;

// ── SINGLE CONTINUOUS ROAD SVG ────────────────────────────
const ContinuousRoad = () => {
    const pathD = [
        `M ${CX[0]},${RY[0]}`,
        `L ${CX[4]},${RY[0]}`,
        `C ${CX[4] + CURVE_EXT},${RY[0]} ${CX[4] + CURVE_EXT},${RY[1]} ${CX[4]},${RY[1]}`,
        `L ${CX[0]},${RY[1]}`,
        `C ${CX[0] - CURVE_EXT},${RY[1]} ${CX[0] - CURVE_EXT},${RY[2]} ${CX[0]},${RY[2]}`,
        `L ${CX[4]},${RY[2]}`,
        `C ${CX[4] + CURVE_EXT},${RY[2]} ${CX[4] + CURVE_EXT},${RY[3]} ${CX[4]},${RY[3]}`,
        `L ${CX[0]},${RY[3]}`,
        `C ${CX[0] - CURVE_EXT},${RY[3]} ${CX[0] - CURVE_EXT},${RY[4]} ${CX[0]},${RY[4]}`,
        `L ${CX[1]},${RY[4]}`,
    ].join(" ");

    return (
        <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 2 }}
            preserveAspectRatio="none"
            viewBox={`0 0 ${VB_W} ${VB_H}`}
        >
            <defs>
                <filter id="roadShadow" x="-5%" y="-5%" width="110%" height="110%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.08" />
                </filter>
                <filter id="walkerShadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="1" floodOpacity="0.15" />
                </filter>
            </defs>

            {/* Road base */}
            <path
                id="roadPath"
                d={pathD}
                fill="none"
                stroke="#4a4f57"
                strokeWidth={ROAD_W}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#roadShadow)"
            />

            {/* Center dashed white line */}
            <path
                d={pathD}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="12 10"
                strokeLinecap="round"
                opacity="0.9"
            />

            {/* ═══ WALKING GROUP ANIMATION ═══ */}
            {/*
                Tricolor silhouettes — subtle Indian flag symbolism:
                Person 1 (Saffron): #E88A3A (muted saffron)
                Person 2 (White):   #F0EDE8 (warm off-white)
                Person 3 (Green):   #3DAA6D (muted green)

                Colors chosen for strong contrast on dark grey (#4a4f57) road.
                22s duration for calm, meaningful motion.
                Minimal 0.6px bounce over 1.2s — no jerky walking.
            */}
            <g filter="url(#walkerShadow)">

                {/* Person 1 — Saffron 🟠 */}
                <g transform="translate(-8, 0)">
                    <circle cy="-12" r="2.8" fill="#E88A3A" />
                    <rect x="-1.8" y="-9" width="3.6" height="6" rx="1.2" fill="#E88A3A" />
                    <rect x="-2" y="-3.5" width="1.6" height="4.5" rx="0.6" fill="#E88A3A" />
                    <rect x="0.4" y="-3.5" width="1.6" height="4.5" rx="0.6" fill="#E88A3A" />
                </g>

                {/* Person 2 — White ⚪ */}
                <g transform="translate(0, 0)">
                    <circle cy="-12" r="2.8" fill="#F0EDE8" />
                    <rect x="-1.8" y="-9" width="3.6" height="6" rx="1.2" fill="#F0EDE8" />
                    <rect x="-2" y="-3.5" width="1.6" height="4.5" rx="0.6" fill="#F0EDE8" />
                    <rect x="0.4" y="-3.5" width="1.6" height="4.5" rx="0.6" fill="#F0EDE8" />
                </g>

                {/* Person 3 — Green 🟢 (slightly smaller) */}
                <g transform="translate(8, 0)">
                    <circle cy="-11" r="2.4" fill="#3DAA6D" />
                    <rect x="-1.5" y="-8.5" width="3" height="5.5" rx="1" fill="#3DAA6D" />
                    <rect x="-1.7" y="-3.5" width="1.4" height="4" rx="0.5" fill="#3DAA6D" />
                    <rect x="0.3" y="-3.5" width="1.4" height="4" rx="0.5" fill="#3DAA6D" />
                </g>

                {/* Shadow ellipse beneath group */}
                <ellipse cx="0" cy="2" rx="14" ry="2" fill="rgba(0,0,0,0.12)" />

                {/* Smooth motion along road — 22s, calm linear pace */}
                <animateMotion
                    dur="45s"
                    repeatCount="indefinite"
                    rotate="auto"
                    calcMode="linear"
                >
                    <mpath href="#roadPath" />
                </animateMotion>

                {/* Minimal walking sway — 0.6px bounce over 1.2s */}
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="0,0; 0,-0.6; 0,0"
                    dur="1.2s"
                    repeatCount="indefinite"
                    additive="sum"
                />
            </g>
        </svg>
    );
};

// ── CARD COMPONENT ────────────────────────────────────────
//
// LAYERING: Wrapper has NO z-index (no stacking context).
//   Card background  (z-1) ← behind road
//   Road SVG         (z-2) ← between
//   Card content     (z-3) ← above road
//
const Card = ({ day }: { day: any }) => {
    return (
        <div
            className="w-full relative"
            style={{ height: `${CARD_H}px` }}
        >
            {/* ═══ LAYER 1: Card Background ═══ */}
            <div
                className="absolute inset-0 bg-white border border-slate-200 rounded-2xl shadow-[0_4px_24px_rgb(0,0,0,0.05)] hover:shadow-lg transition-shadow duration-200"
                style={{ zIndex: 1 }}
            />

            {/* ═══ LAYER 3: Anchor circle ═══ */}
            <div
                className="absolute left-1/2 w-4 h-4 rounded-full border-[3.5px] border-[#4a4f57] bg-white shadow-sm"
                style={{
                    top: `${ANCHOR_Y_OFFSET}px`,
                    transform: "translate(-50%, -50%)",
                    zIndex: 3,
                }}
            />

            {/* ═══ LAYER 3: Top accent bar ═══ */}
            <div
                className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#F97316] to-[#10B981] rounded-t-2xl"
                style={{ zIndex: 3 }}
            />

            {/* ═══ LAYER 3: Card content ═══ */}
            <div
                className="absolute inset-0 px-5 pt-7 pb-7 flex flex-col rounded-2xl"
                style={{ zIndex: 3 }}
            >
                {/* ── TOP SECTION: Day + Location ── */}
                <div className="bg-white rounded-lg px-2 py-2">
                    <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[15px] font-extrabold text-slate-600 flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-[#F97316]" /> Day {day.day}
                        </span>
                        <span className="text-[14px] font-semibold text-slate-500">
                            {day.date}
                        </span>
                    </div>
                    <h3 className="text-[18px] font-bold text-[#0F172A] leading-snug flex items-start gap-1.5">
                        <MapPin className="w-[18px] h-[18px] text-[#F97316] flex-shrink-0 mt-0.5" />
                        {day.locationName}
                    </h3>
                </div>

                {/* ── SPACER (road passes through at 148px) ── */}
                <div className="flex-grow min-h-[32px]" />

                {/* ── MIDDLE SECTION: Category + Partner ── */}
                <div className="bg-white rounded-lg px-2 py-2 mb-4">
                    <span className="inline-block px-2.5 py-1 rounded bg-slate-50 text-slate-600 text-[14px] font-bold border border-slate-100 mb-1">
                        {day.category}
                    </span>
                    {day.partner && (
                        <div className="flex items-center gap-1.5 mt-1">
                            {day.partnerLogo ? (
                                <img src={day.partnerLogo} alt={day.partner} className="w-5 h-5 object-contain rounded-sm" />
                            ) : (
                                <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            )}
                            <p className="text-[14px] font-medium text-slate-600 leading-tight line-clamp-1">
                                {day.partner}
                            </p>
                        </div>
                    )}
                </div>

                {/* ── BOTTOM SECTION: Register button ── */}
                <Link
                    to={`/safai-yatra/register?location=${encodeURIComponent(day.locationName)}&day=${day.day}`}
                    className="w-full py-3 bg-[#0F172A] hover:bg-slate-800 text-white font-bold rounded-xl shadow-sm transition-colors text-[13px] flex items-center justify-center uppercase tracking-wider"
                >
                    Register
                </Link>
            </div>
        </div>
    );
};

// ── MOBILE CONSTANTS ──────────────────────────────────────
const M_CARD_H = 190;
const M_ANCHOR_Y = 95;
const M_ROW_GAP = 60;
const M_VB_W = 600;
const MCX = [150, 450]; // Column centers in 600px viewbox

// ── MOBILE ZIG-ZAG ROAD ───────────────────────────────────
const MobileZigZagRoad = ({ rowsCount }: { rowsCount: number }) => {
    const M_VB_H = rowsCount * M_CARD_H + (rowsCount - 1) * M_ROW_GAP;
    const RY_M = Array.from({ length: rowsCount }, (_, i) => i * (M_CARD_H + M_ROW_GAP) + M_ANCHOR_Y);

    const points: string[] = [];
    for (let i = 0; i < rowsCount; i++) {
        const y = RY_M[i];
        if (i % 2 === 0) {
            // Left to Right
            points.push(`${i === 0 ? 'M' : 'L'} ${MCX[0]},${y}`);
            points.push(`L ${MCX[1]},${y}`);
            // Curve to next row if exists
            if (i < rowsCount - 1) {
                const nextY = RY_M[i + 1];
                points.push(`C ${MCX[1] + 100},${y} ${MCX[1] + 100},${nextY} ${MCX[1]},${nextY}`);
            }
        } else {
            // Right to Left
            points.push(`L ${MCX[0]},${y}`);
            // Curve to next row if exists
            if (i < rowsCount - 1) {
                const nextY = RY_M[i + 1];
                points.push(`C ${MCX[0] - 100},${y} ${MCX[0] - 100},${nextY} ${MCX[0]},${nextY}`);
            }
        }
    }

    const pathD = points.join(" ");

    return (
        <svg
            className="absolute inset-0 w-full pointer-events-none"
            style={{ height: `${M_VB_H}px`, zIndex: 2 }}
            preserveAspectRatio="none"
            viewBox={`0 0 ${M_VB_W} ${M_VB_H}`}
        >
            <path
                id="mobileRoadPath"
                d={pathD}
                fill="none"
                stroke="#4a4f57"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d={pathD}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="12 10"
                strokeLinecap="round"
                opacity="0.8"
            />

            {/* Walker animation */}
            <g filter="url(#walkerShadow)">
                <g opacity="0.9">
                    <circle cy="-12" r="2.8" fill="#E88A3A" />
                    <circle cy="-12" r="2.8" fill="#F0EDE8" transform="translate(8, 0)" />
                    <circle cy="-12" r="2.8" fill="#3DAA6D" transform="translate(-8, 0)" />
                    <ellipse cy="2" rx="14" ry="2" fill="rgba(0,0,0,0.12)" />
                </g>
                <animateMotion
                    dur="40s"
                    repeatCount="indefinite"
                    rotate="auto"
                    calcMode="linear"
                >
                    <mpath href="#mobileRoadPath" />
                </animateMotion>
                <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="0,0; 0,-0.6; 0,0"
                    dur="1.2s"
                    repeatCount="indefinite"
                    additive="sum"
                />
            </g>
        </svg>
    );
};

// ── MOBILE CARD ───────────────────────────────────────────
const MobileCard = ({ day }: { day: any }) => (
    <div className="relative w-full" style={{ height: `${M_CARD_H}px` }}>
        {/* Layer 1: Background */}
        <div className="absolute inset-x-1 inset-y-0 bg-white border border-slate-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] z-[1]" />

        {/* Layer 3: Anchor */}
        <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-[2.5px] border-[#4a4f57] bg-white z-[3]"
            style={{ marginTop: '-4px' }} // Adjust for visual center
        />

        {/* Layer 3: Top accent */}
        <div className="absolute top-0 inset-x-1 h-1 bg-gradient-to-r from-[#F97316] to-[#10B981] rounded-t-xl z-[3]" />

        {/* Layer 3: Content */}
        <Link
            to={`/safai-yatra/register?location=${encodeURIComponent(day.locationName)}&day=${day.day}`}
            className="absolute inset-0 z-[3] p-3 flex flex-col items-center justify-between"
        >
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex flex-col items-center justify-center text-white shadow-sm shrink-0">
                <span className="text-[7px] font-bold uppercase leading-none">Day</span>
                <span className="text-sm font-black leading-tight">{day.day}</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center py-2 min-w-0 w-full mt-7">
                <h3 className="text-[13px] font-bold text-[#0F172A] text-center leading-tight line-clamp-2 px-1">
                    {day.locationName}
                </h3>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                    {day.date}
                </p>
                {day.partner && (
                    <div className="flex flex-col items-center gap-1 mt-1 w-full justify-center">
                        {day.partnerLogo && (
                            <img src={day.partnerLogo} alt={day.partner} className="w-5 h-5 object-contain rounded-sm" />
                        )}
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight truncate w-full text-center px-2">
                            {day.partner}
                        </p>
                    </div>
                )}
            </div>

            <div className="w-full py-1.5 bg-slate-900 text-white text-[9px] font-bold rounded-lg text-center uppercase tracking-wider mt-auto">
                Register
            </div>
        </Link>
    </div>
);

// ── MAIN SECTION ──────────────────────────────────────────
export const SafaiJourneyTimeline = () => {
    // Desktop data
    const row1 = safaiJourneyData.slice(0, 5);
    const row2 = safaiJourneyData.slice(5, 10).reverse();
    const row3 = safaiJourneyData.slice(10, 15);
    const row4 = safaiJourneyData.slice(15, 20).reverse();
    const row5 = safaiJourneyData.slice(20, 22);

    // Mobile data (Rows of 2)
    const mobileRows: any[][] = [];
    for (let i = 0; i < safaiJourneyData.length; i += 2) {
        const chunk = safaiJourneyData.slice(i, i + 2);
        // Reverse every other row for visual zig-zag alignment
        if ((i / 2) % 2 === 1) {
            mobileRows.push(chunk.reverse());
        } else {
            mobileRows.push(chunk);
        }
    }

    const rowGrid = "grid grid-cols-5 gap-x-[44px] items-stretch";

    return (
        <section className="bg-slate-50 relative py-10 md:py-20 border-y border-slate-200 overflow-hidden" id="timeline">

            {/* Section Header */}
            <div className="text-center max-w-4xl mx-auto mb-10 md:mb-16 relative z-20 px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-[#0F172A] mb-3 font-display leading-tight">
                    22 Days. 22 Locations. <br className="md:hidden" /><span className="text-[#F97316]">Road to Change.</span>
                </h2>
                <div className="flex h-1.5 w-32 mx-auto mb-4 rounded-full overflow-hidden shadow-sm">
                    <div className="flex-1 bg-[#F97316]" />
                    <div className="flex-1 bg-white" />
                    <div className="flex-1 bg-[#10B981]" />
                </div>
                <p className="text-slate-600 font-medium md:text-lg">Follow the complete route of our upcoming mega cleanathon.</p>
            </div>

            {/* ═══ MOBILE VIEW (< lg) ═══ */}
            <div className="lg:hidden px-3 max-w-sm mx-auto relative">
                {/* Mobile Road Background */}
                <MobileZigZagRoad rowsCount={mobileRows.length} />

                {/* Cards Grid */}
                <div className="relative z-10 flex flex-col" style={{ gap: `${M_ROW_GAP}px` }}>
                    {mobileRows.map((row, rowIdx) => (
                        <div key={rowIdx} className="grid grid-cols-2 gap-x-4">
                            {row.map((d) => (
                                <MobileCard key={d.day} day={d} />
                            ))}
                            {row.length === 1 && <div />}
                        </div>
                    ))}
                </div>
            </div>

            {/* ═══ DESKTOP VIEW (lg+) ═══ */}
            <div className="hidden lg:block w-full max-w-[1500px] mx-auto relative px-10" style={{ height: "auto" }}>

                {/* Road layer */}
                <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
                    <ContinuousRoad />
                </div>

                {/* Card grid */}
                <div className="relative flex flex-col pt-3 pb-3" style={{ gap: `${ROW_GAP}px` }}>
                    <div className={rowGrid}>
                        {row1.map((d) => <Card key={d.day} day={d} />)}
                    </div>
                    <div className={rowGrid}>
                        {row2.map((d) => <Card key={d.day} day={d} />)}
                    </div>
                    <div className={rowGrid}>
                        {row3.map((d) => <Card key={d.day} day={d} />)}
                    </div>
                    <div className={rowGrid}>
                        {row4.map((d) => <Card key={d.day} day={d} />)}
                    </div>
                    <div className={rowGrid}>
                        {row5.map((d) => <Card key={d.day} day={d} />)}
                        <div className="col-span-3" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SafaiJourneyTimeline;
