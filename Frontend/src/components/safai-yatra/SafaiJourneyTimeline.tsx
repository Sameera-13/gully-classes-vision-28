import { Calendar, MapPin, Users, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { safaiJourneyData, SafaiJourneyDay } from "@/data/safaiJourneyData";
import KaarwanLogo from "./KaarwanLogo";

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
const CARD_H = 405; // Total card height
const ANCHOR_Y_OFFSET = 202; // Exactly centered horizontally (405/2 ≈ 202)
const ROW_GAP = 85;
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

// ── VOLUNTEER ILLUSTRATIONS ───────────────────────────────
const VolunteerBroom = () => (
    <g transform="scale(1.35) translate(-5, -18)">
        <ellipse cx="5" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.2)" />
        <rect x="1" y="-2" width="8" height="14" rx="3" fill="#F97316" />
        <circle cx="5" cy="-6" r="4.5" fill="#FFE0BD" />
        <path d="M2,-8 Q5,-10 8,-8 L8,-5 Q5,-7 2,-5 Z" fill="#333" />
        <line x1="3" y1="12" x2="3" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="7" y1="12" x2="7" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="-3" y1="-8" x2="11" y2="10" stroke="#8B5A2B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9,7 L15,18 L7,16 Z" fill="#EAB308" />
        <path d="M5,0 Q1,2 1,5" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
    </g>
);

const VolunteerBag = () => (
    <g transform="scale(1.35) translate(-5, -18)">
        <ellipse cx="5" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.2)" />
        <path d="M9,-2 C13,-2 15,8 15,12 C15,16 11,18 7,18 C3,18 1,16 1,12 C1,10 3,-2 9,-2 Z" fill="#10B981" opacity="0.9" />
        <rect x="-1" y="-3" width="8" height="15" rx="3" fill="#3B82F6" />
        <circle cx="3" cy="-7" r="4" fill="#FFC9A8" />
        <circle cx="3" cy="-7" r="4.5" fill="none" stroke="#222" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="1" y1="12" x2="1" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="5" y1="12" x2="5" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
    </g>
);

const VolunteerFlag = () => (
    <g transform="scale(1.35) translate(-5, -18)">
        <ellipse cx="5" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.2)" />
        <rect x="1" y="-3" width="8" height="15" rx="3" fill="#10B981" />
        <circle cx="5" cy="-7" r="4" fill="#FFE0BD" />
        <line x1="3" y1="12" x2="3" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="7" y1="12" x2="7" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="13" y1="-14" x2="13" y2="12" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13,-14 L25,-10 L13,-6 Z" fill="#F97316" />
        <line x1="7" y1="0" x2="13" y2="2" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
    </g>
);

const VolunteerKit = () => (
    <g transform="scale(1.35) translate(-5, -18)">
        <ellipse cx="5" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.2)" />
        <rect x="1" y="-3" width="8" height="15" rx="3" fill="#EAB308" />
        <circle cx="5" cy="-7" r="4" fill="#8B4513" />
        <line x1="3" y1="12" x2="3" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="7" y1="12" x2="7" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="9" y="5" width="6" height="6" rx="1" fill="#FFFFFF" stroke="#333" strokeWidth="1" />
        <line x1="10" y1="8" x2="14" y2="8" stroke="#333" strokeWidth="1" />
        <line x1="12" y1="6" x2="12" y2="10" stroke="#333" strokeWidth="1" />
        <path d="M5,0 Q8,2 10,4" fill="none" stroke="#EAB308" strokeWidth="2.5" strokeLinecap="round" />
    </g>
);

const VolunteerWoman = () => (
    <g transform="scale(1.35) translate(-5, -18)">
        <ellipse cx="5" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.2)" />
        <path d="M2,-2 L8,-2 L10,12 L0,12 Z" fill="#E879F9" />
        <circle cx="5" cy="-6" r="4" fill="#FFE0BD" />
        <path d="M2,-8 Q5,-10 8,-8 L9,-2 Q5,-4 1,-2 Z" fill="#1F2937" />
        <line x1="3" y1="12" x2="3" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="7" y1="12" x2="7" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M5,0 Q10,2 8,6" fill="none" stroke="#E879F9" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="6" y="6" width="5" height="6" rx="1" fill="#10B981" />
        <path d="M7,6 C7,4 9,4 9,6" fill="none" stroke="#333" strokeWidth="1" />
    </g>
);

const VolunteerChild = () => (
    <g transform="scale(1) translate(-5, -12)">
        <ellipse cx="5" cy="18" rx="6" ry="2" fill="rgba(0,0,0,0.2)" />
        <rect x="2" y="2" width="6" height="8" rx="2" fill="#38BDF8" />
        <circle cx="5" cy="-2" r="4" fill="#FFE0BD" />
        <path d="M2,-4 Q5,-6 8,-4 L8,-2 Q5,-4 2,-2 Z" fill="#451A03" />
        <line x1="3" y1="10" x2="3" y2="18" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        <line x1="7" y1="10" x2="7" y2="18" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        <path d="M3,3 Q-2,0 0,-4" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        <path d="M7,3 Q10,5 9,8" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
    </g>
);

const VolunteerChild2 = () => (
    <g transform="scale(0.95) translate(-5, -12)">
        <ellipse cx="5" cy="18" rx="5" ry="2" fill="rgba(0,0,0,0.2)" />
        <rect x="2.5" y="3" width="5" height="7" rx="1.5" fill="#FB7185" />
        <circle cx="5" cy="-1" r="3.5" fill="#FFE0BD" />
        <circle cx="2" cy="-1" r="1.5" fill="#1F2937" />
        <circle cx="8" cy="-1" r="1.5" fill="#1F2937" />
        <line x1="3.5" y1="10" x2="3.5" y2="18" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="6.5" y1="10" x2="6.5" y2="18" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3.5,4 Q0,6 2,9" fill="none" stroke="#FB7185" strokeWidth="1.5" strokeLinecap="round" />
    </g>
);

const VolunteerMan = () => (
    <g transform="scale(1.35) translate(-5, -18)">
        <ellipse cx="5" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.2)" />
        <rect x="1" y="-2" width="8" height="14" rx="3" fill="#3B82F6" />
        <circle cx="5" cy="-6" r="4.5" fill="#FFC9A8" />
        <path d="M2,-8 Q5,-10 8,-8 L8,-5 Q5,-7 2,-5 Z" fill="#475569" />
        <line x1="3" y1="12" x2="3" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="7" y1="12" x2="7" y2="18" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M7,0 Q12,-3 14,-8" fill="none" stroke="#FFC9A8" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="10" y="-12" width="8" height="5" rx="0.5" fill="#EF4444" />
        <line x1="14" y1="-7" x2="14" y2="-1" stroke="#8B5A2B" strokeWidth="1" />
    </g>
);

const Minibus = () => (
    <g transform="scale(1.5) translate(-10, -12)">
        <ellipse cx="10" cy="15" rx="16" ry="4" fill="rgba(0,0,0,0.2)" />
        <path d="M-6,0 L24,0 C28,0 30,5 30,10 L30,15 L-10,15 L-10,4 C-10,0 -8,0 -6,0 Z" fill="#3B82F6" />
        <rect x="-6" y="2" width="6" height="5" rx="1" fill="#BAE6FD" />
        <rect x="2" y="2" width="6" height="5" rx="1" fill="#BAE6FD" />
        <rect x="10" y="2" width="6" height="5" rx="1" fill="#BAE6FD" />
        <rect x="18" y="2" width="6" height="5" rx="1" fill="#BAE6FD" />

        <rect x="-8" y="8.5" width="37" height="4.5" fill="#FFFFFF" rx="0.5" />
        <text x="10.5" y="11.8" fill="#F97316" fontSize="3" fontWeight="900" textAnchor="middle" style={{ fontFamily: 'system-ui, sans-serif', letterSpacing: '0.4px' }}>SAFAI YATRA</text>

        <circle cx="-2" cy="15" r="3.5" fill="#1E293B" />
        <circle cx="22" cy="15" r="3.5" fill="#1E293B" />
    </g>
);

const Car = ({ color = "#10B981" }: { color?: string }) => (
    <g transform="scale(1.3) translate(-5, -10)">
        <ellipse cx="6" cy="10" rx="12" ry="3" fill="rgba(0,0,0,0.2)" />
        <path d="M-2,2 L10,2 L16,6 L20,6 C22,6 22,10 22,10 L-8,10 C-8,10 -8,6 -6,6 L-2,2 Z" fill={color} />
        <path d="M-1,3 L9,3 L13,6 L-5,6 Z" fill="#BAE6FD" />
        <circle cx="-2" cy="10" r="3" fill="#1E293B" />
        <circle cx="14" cy="10" r="3" fill="#1E293B" />
        <line x1="-8" y1="8" x2="20" y2="8" stroke="#F97316" strokeWidth="1" />
    </g>
);

// ── ROAD BASE (BEHIND CARDS) ──────────────────────────────
const RoadBase = () => {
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
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            style={{ zIndex: 20 }}
            preserveAspectRatio="none"
            viewBox={`0 0 ${VB_W} ${VB_H}`}
        >
            <path
                id="roadPath"
                d={pathD}
                fill="none"
                stroke="#4a4f57"
                strokeWidth={ROAD_W}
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
                opacity="0.9"
            />
        </svg>
    );
};

// ── ROAD ANIMATION (ON TOP OF CARDS) ──────────────────────
const RoadAnimation = () => {
    return (
        <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            style={{ zIndex: 30 }}
            preserveAspectRatio="none"
            viewBox={`0 0 ${VB_W} ${VB_H}`}
        >
            <defs>
                <filter id="walkerShadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="1" floodOpacity="0.15" />
                </filter>
            </defs>

            {/* ═══ VEHICLES ANIMATION ═══ */}
            <g filter="url(#walkerShadow)">
                <g>
                    <Minibus />
                    <animateMotion dur="60s" repeatCount="indefinite" calcMode="linear" begin="-6s">
                        <mpath href="#roadPath" />
                    </animateMotion>
                </g>
                <g>
                    <Car color="#F97316" />
                    <animateMotion dur="60s" repeatCount="indefinite" calcMode="linear" begin="-3.3s">
                        <mpath href="#roadPath" />
                    </animateMotion>
                </g>
                <g>
                    <Car color="#3B82F6" />
                    <animateMotion dur="60s" repeatCount="indefinite" calcMode="linear" begin="0s">
                        <mpath href="#roadPath" />
                    </animateMotion>
                </g>
            </g>

            {/* ═══ WALKING GROUP ANIMATION ═══ */}
            <g filter="url(#walkerShadow)">
                <g>
                    <VolunteerWoman />
                    <animateTransform attributeName="transform" type="translate" values="-40,2; -40,0; -40,2" dur="0.52s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerFlag />
                    <animateTransform attributeName="transform" type="translate" values="-22,-2; -22,-4; -22,-2" dur="0.6s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerChild />
                    <animateTransform attributeName="transform" type="translate" values="-8,3; -8,1; -8,3" dur="0.46s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerBroom />
                    <animateTransform attributeName="transform" type="translate" values="5,-1; 5,-3; 5,-1" dur="0.48s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerBag />
                    <animateTransform attributeName="transform" type="translate" values="22,1; 22,-1; 22,1" dur="0.54s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerChild2 />
                    <animateTransform attributeName="transform" type="translate" values="35,4; 35,2; 35,4" dur="0.49s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerKit />
                    <animateTransform attributeName="transform" type="translate" values="46,-2; 46,-4; 46,-2" dur="0.5s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerMan />
                    <animateTransform attributeName="transform" type="translate" values="62,0; 62,-2; 62,0" dur="0.55s" repeatCount="indefinite" />
                </g>

                <animateMotion dur="60s" repeatCount="indefinite" calcMode="linear" begin="-10.5s">
                    <mpath href="#roadPath" />
                </animateMotion>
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
const Card = ({ day }: { day: SafaiJourneyDay }) => {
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
                className="absolute inset-x-0 top-0 bottom-2 px-5 pt-6 pb-6 flex flex-col"
                style={{ zIndex: 3 }}
            >
                <div>
                    {/* ── TOP SECTION: Day + Location (Fixed Height for Alignment) ── */}
                    <div className="bg-white rounded-lg px-2 py-2 min-h-[95px]">
                        <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[14px] font-extrabold text-slate-500 uppercase tracking-wide">
                                Day {day.day}
                            </span>
                            {day.status === 'completed' ? (
                                <span className="text-[11px] font-black bg-emerald-500 text-white px-2 py-0.5 rounded-md shadow-sm animate-pulse">
                                    DONE
                                </span>
                            ) : (
                                <span className="text-[13px] font-semibold text-slate-400">
                                    {day.date}
                                </span>
                            )}
                        </div>

                        <h3 className="text-[17px] font-bold text-[#0F172A] leading-tight flex items-start gap-1.5 min-h-[42px] mb-1">
                            <MapPin className="w-[18px] h-[18px] text-[#F97316] flex-shrink-0 mt-0.5" />
                            {day.locationName}
                        </h3>

                        {day.locationLink && (
                            <a
                                href={day.locationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-[#F97316] rounded-lg text-[12px] font-bold hover:bg-orange-100 transition-colors shadow-sm mt-1"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <ExternalLink className="w-3.5 h-3.5" />
                                View on Map
                            </a>
                        )}
                    </div>

                    {/* ── CATEGORY SECTION: Aligned perfectly under the roadmap circle (148px) ── */}
                    <div
                        className="absolute left-1/2 -translate-x-1/2 z-[4]"
                        style={{ top: `${ANCHOR_Y_OFFSET + 24}px` }}
                    >
                        <span
                            className="inline-block px-2.5 py-1 rounded bg-slate-50 text-slate-600 text-[11px] font-bold border border-slate-100 shadow-[0_2px_4px_rgba(0,0,0,0.02)] uppercase tracking-wider whitespace-nowrap"
                        >
                            {day.category}
                        </span>
                    </div>

                    {/* ── MIDDLE SECTION: Partner (Lowered enough to clear tag but keep space for bottom elements) ── */}
                    {day.partner && (
                        <div className="mt-[120px] px-2 border-t border-slate-100 pt-3 flex items-center gap-3">
                            <div className="w-9 h-9 rounded-md bg-slate-50 flex items-center justify-center border border-slate-100 p-1 shrink-0">
                                {day.partner === "Kaarwan Foundation" ? (
                                    <KaarwanLogo className="w-full h-full" />
                                ) : day.partnerLogo ? (
                                    <img src={day.partnerLogo} alt={day.partner} className="w-full h-full object-contain" />
                                ) : (
                                    <Users className="w-5 h-5 text-slate-300" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest leading-none mb-1">Partner</p>
                                <p className="text-[14px] font-black text-slate-800 truncate">
                                    {day.partner}
                                </p>
                            </div>
                        </div>
                    )}

                    {day.status === 'completed' && (
                        <div className="px-2 mt-2.5 grid grid-cols-2 gap-2">
                            <div className="bg-emerald-50/50 p-1.5 rounded-xl border border-emerald-100/50 flex flex-col items-center">
                                <span className="text-[9px] font-bold text-emerald-800/60 uppercase tracking-wider">Volunteers</span>
                                <span className="text-[14px] font-black text-emerald-700 leading-none mt-1">{day.volunteers}+</span>
                            </div>
                            <div className="bg-orange-50/50 p-1.5 rounded-xl border border-orange-100/50 flex flex-col items-center">
                                <span className="text-[9px] font-bold text-orange-810/60 uppercase tracking-wider">Garbage</span>
                                <span className="text-[14px] font-black text-orange-700 leading-none mt-1">{day.wasteCollectedKg}kg</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* ── BOTTOM SECTION: Action button (Compact) ── */}
                <div className="mt-auto pt-4">
                    {day.status === 'completed' ? (
                        <div className="w-full py-3 bg-emerald-50/80 text-emerald-700 border border-emerald-200/60 font-black rounded-full shadow-[0_2px_12px_rgba(16,185,129,0.08)] transition-all text-[11px] flex items-center justify-center uppercase tracking-[0.1em] gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5" /> COMPLETED
                        </div>
                    ) : (
                        <Link
                            to={`/safai-yatra/day/${day.day}`}
                            className="w-full py-3 bg-[#0F172A] hover:bg-slate-800 text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all text-[11px] flex items-center justify-center uppercase tracking-[0.1em]"
                        >
                            Register
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

// ── MOBILE CONSTANTS ──────────────────────────────────────
const M_CARD_H = 310;
const M_ANCHOR_Y = 155;
const M_ROW_GAP = 70;
const M_VB_W = 600;
const MCX = [150, 450]; // Column centers in 600px viewbox

// ── MOBILE ROAD BASE (BEHIND CARDS) ──────────────────────
const MobileRoadBase = ({ rowsCount }: { rowsCount: number }) => {
    const M_VB_H = rowsCount * M_CARD_H + (rowsCount - 1) * M_ROW_GAP;
    const RY_M = Array.from({ length: rowsCount }, (_, i) => i * (M_CARD_H + M_ROW_GAP) + M_ANCHOR_Y);

    const points: string[] = [];
    for (let i = 0; i < rowsCount; i++) {
        const y = RY_M[i];
        if (i % 2 === 0) {
            points.push(`${i === 0 ? 'M' : 'L'} ${MCX[0]},${y}`);
            points.push(`L ${MCX[1]},${y}`);
            if (i < rowsCount - 1) {
                const nextY = RY_M[i + 1];
                points.push(`C ${MCX[1] + 50},${y} ${MCX[1] + 50},${nextY} ${MCX[1]},${nextY}`);
            }
        } else {
            points.push(`L ${MCX[0]},${y}`);
            if (i < rowsCount - 1) {
                const nextY = RY_M[i + 1];
                points.push(`C ${MCX[0] - 50},${y} ${MCX[0] - 50},${nextY} ${MCX[0]},${nextY}`);
            }
        }
    }
    const pathD = points.join(" ");

    return (
        <svg
            className="absolute inset-0 w-full pointer-events-none overflow-visible"
            style={{ height: `${M_VB_H}px`, zIndex: 1 }}
            preserveAspectRatio="none"
            viewBox={`0 0 ${M_VB_W} ${M_VB_H}`}
        >
            <defs>
                {/* This filter is for the road itself, not the walkers, so it stays with the base */}
                <filter id="roadShadowMobile" x="-5%" y="-5%" width="110%" height="110%">
                    <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.08" />
                </filter>
            </defs>
            <path
                id="mobileRoadPath"
                d={pathD}
                fill="none"
                stroke="#4a4f57"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#roadShadowMobile)"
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
        </svg>
    );
};

// ── MOBILE ROAD ANIMATION (ON TOP OF CARDS) ───────────────
const MobileRoadAnimation = ({ rowsCount }: { rowsCount: number }) => {
    const M_VB_H = rowsCount * M_CARD_H + (rowsCount - 1) * M_ROW_GAP;
    return (
        <svg
            className="absolute inset-0 w-full pointer-events-none overflow-visible"
            style={{ height: `${M_VB_H}px`, zIndex: 30 }}
            preserveAspectRatio="none"
            viewBox={`0 0 ${M_VB_W} ${M_VB_H}`}
        >
            <defs>
                <filter id="walkerShadowMobile" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="1.5" stdDeviation="1" floodOpacity="0.15" />
                </filter>
            </defs>
            {/* ═══ VEHICLES ANIMATION (MOBILE) ═══ */}
            <g filter="url(#walkerShadowMobile)">
                {/* Minibus following people */}
                <g>
                    <Minibus />
                    <animateMotion
                        dur="55s"
                        repeatCount="indefinite"
                        calcMode="linear"
                        begin="-5.5s"
                    >
                        <mpath href="#mobileRoadPath" />
                    </animateMotion>
                </g>

                {/* Car 1 following minibus */}
                <g>
                    <Car color="#F97316" />
                    <animateMotion
                        dur="55s"
                        repeatCount="indefinite"
                        calcMode="linear"
                        begin="-3s"
                    >
                        <mpath href="#mobileRoadPath" />
                    </animateMotion>
                </g>

                {/* Car 2 following car 1 */}
                <g>
                    <Car color="#3B82F6" />
                    <animateMotion
                        dur="55s"
                        repeatCount="indefinite"
                        calcMode="linear"
                        begin="0s"
                    >
                        <mpath href="#mobileRoadPath" />
                    </animateMotion>
                </g>
            </g>

            {/* Walker animation */}
            <g filter="url(#walkerShadowMobile)">
                <animateMotion
                    dur="55s"
                    repeatCount="indefinite"
                    calcMode="linear"
                    begin="-10.3s"
                >
                    <mpath href="#mobileRoadPath" />
                </animateMotion>

                {/* Walkers tightly grouped to prevent clipping on mobile display edge loops. Removing scale ensures correct physical size drawing. */}
                <g>
                    <VolunteerWoman />
                    <animateTransform attributeName="transform" type="translate" values="-25,2; -25,0; -25,2" dur="0.52s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerFlag />
                    <animateTransform attributeName="transform" type="translate" values="-14,-2; -14,-4; -14,-2" dur="0.6s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerChild />
                    <animateTransform attributeName="transform" type="translate" values="-5,3; -5,1; -5,3" dur="0.46s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerBroom />
                    <animateTransform attributeName="transform" type="translate" values="4,-1; 4,-3; 4,-1" dur="0.48s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerBag />
                    <animateTransform attributeName="transform" type="translate" values="12,1; 12,-1; 12,1" dur="0.54s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerChild2 />
                    <animateTransform attributeName="transform" type="translate" values="20,4; 20,2; 20,4" dur="0.49s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerKit />
                    <animateTransform attributeName="transform" type="translate" values="28,-2; 28,-4; 28,-2" dur="0.5s" repeatCount="indefinite" />
                </g>
                <g>
                    <VolunteerMan />
                    <animateTransform attributeName="transform" type="translate" values="38,0; 38,-2; 38,0" dur="0.55s" repeatCount="indefinite" />
                </g>
            </g>
        </svg>
    );
};

// ── MOBILE CARD ───────────────────────────────────────────
const MobileCard = ({ day }: { day: SafaiJourneyDay }) => (
    <div className="relative w-full" style={{ height: `${M_CARD_H}px` }}>
        {/* Layer 1: Background */}
        <div className="absolute inset-x-1 inset-y-0 bg-white border border-slate-200 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] z-[1]" />

        {/* Layer 3: Top accent */}
        <div className="absolute top-0 inset-x-1 h-1.5 bg-gradient-to-r from-[#F97316] to-[#10B981] rounded-t-xl z-[3]" />

        {/* Layer 3: Content */}
        <div
            className="absolute inset-0 z-[3] p-4 flex flex-col items-center justify-between h-full"
        >
            {/* Day Badge */}
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex flex-col items-center justify-center text-white shadow-sm shrink-0">
                <span className="text-[7px] font-bold uppercase leading-none">Day</span>
                <span className="text-sm font-black leading-tight">{day.day}</span>
            </div>

            {/* Main Info */}
            <div className="flex-1 flex flex-col items-center justify-center py-2 min-w-0 w-full">
                <h3 className="text-[14px] font-bold text-[#0F172A] text-center leading-tight line-clamp-2 px-1 mb-1">
                    {day.locationName}
                </h3>
                {day.locationLink && (
                    <a
                        href={day.locationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 bg-orange-50 text-[#F97316] rounded-md text-[10px] font-bold hover:bg-orange-100 transition-colors mb-1.5"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <ExternalLink className="w-3 h-3" />
                        View on Map
                    </a>
                )}
                {day.status === 'completed' ? (
                    <p className="text-[11px] bg-emerald-600 text-white font-black px-2 py-0.5 rounded-full mb-1 animate-pulse">
                        DONE
                    </p>
                ) : (
                    <p className="text-[11px] text-slate-500 font-medium mb-1">
                        {day.date}
                    </p>
                )}
                
                {/* Category Tag */}
                <span className="inline-block px-2 py-0.5 rounded bg-slate-50 text-slate-500 text-[9px] font-bold border border-slate-100 uppercase tracking-tighter mb-2">
                    {day.category}
                </span>

                {day.partner && (
                    <div className="flex flex-col items-center gap-1 w-full justify-center">
                        {(day.partner === "Kaarwan Foundation" || day.partner === "Karwaa Foundation") ? (
                            <KaarwanLogo className="w-4 h-4" />
                        ) : day.partnerLogo && (
                            <img src={day.partnerLogo} alt={day.partner} className="w-5 h-5 object-contain rounded-sm" />
                        )}
                        <p className="text-[11px] text-slate-600 font-black uppercase tracking-tight truncate w-full text-center px-1">
                            {day.partner}
                        </p>
                    </div>
                )}
            </div>

            {/* Bottom Button */}
            <div className="w-full mt-auto pt-2">
                {day.status === 'completed' ? (
                    <div className="w-full py-2.5 bg-emerald-50/80 text-emerald-700 border border-emerald-200/60 text-[10px] font-black rounded-full text-center uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-[0_2px_8px_rgba(16,185,129,0.06)]">
                        <CheckCircle2 className="w-3 h-3" /> COMPLETED
                    </div>
                ) : (
                    <Link
                        to={`/safai-yatra/day/${day.day}`}
                        className="w-full py-2.5 bg-slate-900 text-white text-[10px] font-bold rounded-full text-center uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-md"
                    >
                        Register
                    </Link>
                )}
            </div>
        </div>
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
    const mobileRows: SafaiJourneyDay[][] = [];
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
            <div className="lg:hidden px-3 max-w-sm mx-auto relative content-visibility-auto">
                {/* Layer 1: Road Base (Behind) */}
                <MobileRoadBase rowsCount={mobileRows.length} />

                {/* Layer 2: Cards Grid (Middle) */}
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

                {/* Layer 3: Animation (Top) */}
                <MobileRoadAnimation rowsCount={mobileRows.length} />
            </div>

            {/* ═══ DESKTOP VIEW (lg+) ═══ */}
            <div className="hidden lg:block w-full max-w-[1500px] mx-auto relative px-10" style={{ height: "auto" }}>

                {/* Layer 1: Road Base (Behind cards) */}
                <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
                    <RoadBase />
                </div>

                {/* Layer 2: Card grid (Above road base) */}
                <div className="relative flex flex-col pt-3 pb-3" style={{ gap: `${ROW_GAP}px`, zIndex: 20 }}>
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

                {/* Layer 3: Road Animation (Top) */}
                <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 30 }}>
                    <RoadAnimation />
                </div>
            </div>
        </section>
    );
};

export default SafaiJourneyTimeline;
