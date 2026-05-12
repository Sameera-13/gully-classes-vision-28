import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  Target,
  Eye,
  Heart,
  Users,
  Star,
  Award,
  Lightbulb,
  Shield,
  Rocket,
  Building2,
  MapPin,
  Sparkles,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";

import aboutTeam from "@/assets/core-team-new.jpg";
import classroomTeaching from "@/assets/classroom-teaching.jpg";
import founder from "@/assets/abdul-munaf.jpg";
import majidKhan from "@/assets/majid-khan-cropped.png";


const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "Every child deserves love, care, and opportunity to thrive.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We maintain complete transparency in all our operations.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We believe in the power of community-driven change.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly evolve our methods for greater impact.",
  },
];

const timeline = [
  {
    year: "2017",
    title: "Founded",
    icon: Rocket,
    color: "blue",
    description: "We began our journey in Mumbai by creating a small Facebook group called Help Other, with the vision of contributing positively to society."
  },
  {
    year: "2018",
    title: "Expanding Our Presence",
    icon: Users,
    color: "emerald",
    description: "Our idea reached Kota, Rajasthan, where more friends joined hands. Together, we formed a group dedicated to social work and community development."
  },
  {
    year: "2019",
    title: "Gully Classes Begins",
    icon: Sparkles,
    color: "purple",
    description: "After witnessing the challenges faced by school-going children and people living on the streets, we launched Gully Classes in Kota on 26th January 2020. Shortly after, our work expanded to Mumbai as well."
  },
  {
    year: "2020",
    title: "Community Transformation",
    icon: Building2,
    color: "orange",
    description: "We transformed a closed government school into a Library and Reading Room, later developed into a Community Resource Centre in Belima village, Nagaur district, Rajasthan."
  },
  {
    year: "2021",
    title: "Official Registration",
    icon: Shield,
    color: "blue",
    description: "In February 2021, Gully Classes Foundation was officially registered under Section 8 of the Companies Act, 2013, as a non-profit organization."
  },
  {
    year: "2021",
    title: "First Learning Centre",
    icon: Building2,
    color: "emerald",
    description: "After many struggles, we established our first rented learning centre, providing children with a safe and structured environment for regular education."
  },
  {
    year: "2021",
    title: "Women Empowerment",
    icon: Heart,
    color: "rose",
    description: "Post COVID-19, many girls and women faced financial hardship. To support them, we launched skill-development programs including Mehndi courses to help them become self-reliant."
  },
  {
    year: "2021",
    title: "Media Recognition",
    icon: Star,
    color: "purple",
    description: "Our work was first recognized nationally by Mid-Day. This media coverage helped amplify our mission and brought wider support."
  },
  {
    year: "2022",
    title: "Gully Stray Care",
    icon: Heart,
    color: "orange",
    description: "During the second wave of COVID-19, we started Gully Stray Care to help stray dogs, cats, cows, and other animals affected during the crisis."
  },
  {
    year: "2022",
    title: "International Collaboration",
    icon: MapPin,
    color: "blue",
    description: "Our impact reached beyond borders when a Belgium-based organization partnered with us for the Mithi River cleanup initiative in Mumbai."
  },
  {
    year: "2023",
    title: "Award & Appreciation",
    icon: Award,
    color: "rose",
    description: "We were honored with the Angels of Mumbai award by Free Press Journal for our contribution to education and social development."
  },
];

// ─── Per-milestone storytelling illustrations ──────────────────────────────
const MilestoneIllo = ({ index }: { index: number }) => {
  const illos = [
    // 0 — Founded (Mumbai city skyline)
    <svg key={0} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="url(#sky0)" />
      <defs>
        <linearGradient id="sky0" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(215,80%,95%)" />
          <stop offset="100%" stopColor="hsl(215,80%,85%)" />
        </linearGradient>
      </defs>
      {/* Stars */}
      <circle cx="40" cy="18" r="1.5" fill="hsl(215,80%,55%)" opacity=".6" />
      <circle cx="90" cy="10" r="1" fill="hsl(215,80%,55%)" opacity=".5" />
      <circle cx="200" cy="14" r="1.5" fill="hsl(215,80%,55%)" opacity=".6" />
      <circle cx="270" cy="8" r="1" fill="hsl(215,80%,55%)" opacity=".4" />
      {/* Buildings */}
      <rect x="10" y="70" width="30" height="50" rx="2" fill="hsl(215,50%,65%)" />
      <rect x="14" y="80" width="6" height="6" rx="1" fill="white" opacity=".7" />
      <rect x="24" y="80" width="6" height="6" rx="1" fill="white" opacity=".7" />
      <rect x="14" y="92" width="6" height="6" rx="1" fill="white" opacity=".7" />
      <rect x="24" y="92" width="6" height="6" rx="1" fill="white" opacity=".7" />
      <rect x="45" y="50" width="40" height="70" rx="2" fill="hsl(215,60%,55%)" />
      <rect x="50" y="58" width="8" height="8" rx="1" fill="white" opacity=".7" />
      <rect x="63" y="58" width="8" height="8" rx="1" fill="white" opacity=".7" />
      <rect x="50" y="72" width="8" height="8" rx="1" fill="white" opacity=".6" />
      <rect x="63" y="72" width="8" height="8" rx="1" fill="white" opacity=".6" />
      <rect x="50" y="86" width="8" height="8" rx="1" fill="white" opacity=".5" />
      <rect x="63" y="86" width="8" height="8" rx="1" fill="white" opacity=".5" />
      <rect x="90" y="35" width="50" height="85" rx="2" fill="hsl(215,70%,45%)" />
      <rect x="96" y="44" width="10" height="10" rx="1" fill="white" opacity=".7" />
      <rect x="112" y="44" width="10" height="10" rx="1" fill="white" opacity=".7" />
      <rect x="124" y="44" width="10" height="10" rx="1" fill="white" opacity=".7" />
      <rect x="96" y="60" width="10" height="10" rx="1" fill="white" opacity=".6" />
      <rect x="112" y="60" width="10" height="10" rx="1" fill="white" opacity=".6" />
      <rect x="96" y="76" width="10" height="10" rx="1" fill="white" opacity=".5" />
      <rect x="112" y="76" width="10" height="10" rx="1" fill="white" opacity=".5" />
      {/* Antenna */}
      <line x1="115" y1="35" x2="115" y2="20" stroke="hsl(215,70%,45%)" strokeWidth="2" />
      <circle cx="115" cy="18" r="3" fill="hsl(0,80%,60%)" />
      <rect x="145" y="55" width="35" height="65" rx="2" fill="hsl(215,55%,60%)" />
      <rect x="150" y="63" width="7" height="7" rx="1" fill="white" opacity=".7" />
      <rect x="162" y="63" width="7" height="7" rx="1" fill="white" opacity=".7" />
      <rect x="150" y="76" width="7" height="7" rx="1" fill="white" opacity=".6" />
      <rect x="162" y="76" width="7" height="7" rx="1" fill="white" opacity=".5" />
      <rect x="185" y="65" width="25" height="55" rx="2" fill="hsl(215,50%,70%)" />
      <rect x="220" y="45" width="45" height="75" rx="2" fill="hsl(215,65%,50%)" />
      <rect x="225" y="55" width="9" height="9" rx="1" fill="white" opacity=".7" />
      <rect x="240" y="55" width="9" height="9" rx="1" fill="white" opacity=".7" />
      <rect x="252" y="55" width="9" height="9" rx="1" fill="white" opacity=".7" />
      <rect x="270" y="60" width="40" height="60" rx="2" fill="hsl(215,45%,68%)" />
      {/* Ground */}
      <rect x="0" y="115" width="320" height="5" fill="hsl(215,40%,75%)" />
      {/* Social icon silhouette */}
      <circle cx="280" cy="30" r="12" fill="hsl(215,80%,55%)" opacity=".25" />
      <path d="M276 30 q4-6 8 0 q-4 6-8 0z" fill="hsl(215,80%,55%)" opacity=".5" />
    </svg>,

    // 1 — Expanding Presence (map with pins)
    <svg key={1} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(152,60%,95%)" />
      {/* India outline simplified */}
      <ellipse cx="160" cy="65" rx="90" ry="55" fill="hsl(152,50%,88%)" stroke="hsl(152,50%,70%)" strokeWidth="1.5" strokeDasharray="4 3" />
      {/* State lines */}
      <line x1="120" y1="30" x2="130" y2="90" stroke="hsl(152,50%,70%)" strokeWidth="1" strokeDasharray="3 3" opacity=".6" />
      <line x1="160" y1="20" x2="165" y2="100" stroke="hsl(152,50%,70%)" strokeWidth="1" strokeDasharray="3 3" opacity=".6" />
      <line x1="100" y1="60" x2="230" y2="65" stroke="hsl(152,50%,70%)" strokeWidth="1" strokeDasharray="3 3" opacity=".6" />
      {/* Mumbai pin */}
      <circle cx="118" cy="78" r="8" fill="hsl(215,80%,55%)" opacity=".9" />
      <path d="M118 86 L118 96" stroke="hsl(215,80%,45%)" strokeWidth="2" strokeLinecap="round" />
      <text x="106" y="108" fontSize="8" fill="hsl(215,80%,35%)" fontWeight="bold">Mumbai</text>
      {/* Kota pin */}
      <circle cx="155" cy="52" r="8" fill="hsl(152,70%,40%)" opacity=".9" />
      <path d="M155 60 L155 70" stroke="hsl(152,70%,30%)" strokeWidth="2" strokeLinecap="round" />
      <text x="143" y="80" fontSize="8" fill="hsl(152,70%,25%)" fontWeight="bold">Kota</text>
      {/* Connector line */}
      <path d="M118 78 Q136 55 155 52" stroke="hsl(215,70%,55%)" strokeWidth="1.5" strokeDasharray="4 3" opacity=".7" />
      {/* Radiate rings */}
      <circle cx="118" cy="78" r="14" stroke="hsl(215,80%,55%)" strokeWidth="1" opacity=".3" />
      <circle cx="118" cy="78" r="20" stroke="hsl(215,80%,55%)" strokeWidth="1" opacity=".15" />
      <circle cx="155" cy="52" r="14" stroke="hsl(152,70%,40%)" strokeWidth="1" opacity=".3" />
      <circle cx="155" cy="52" r="20" stroke="hsl(152,70%,40%)" strokeWidth="1" opacity=".15" />
    </svg>,

    // 2 — Gully Classes Begins (open book / chalk)
    <svg key={2} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(270,60%,97%)" />
      {/* Book left page */}
      <path d="M80 30 Q110 25 140 30 L140 95 Q110 90 80 95 Z" fill="hsl(270,50%,90%)" stroke="hsl(270,50%,75%)" strokeWidth="1.5" />
      {/* Book right page */}
      <path d="M140 30 Q170 25 200 30 L200 95 Q170 90 140 95 Z" fill="white" stroke="hsl(270,50%,75%)" strokeWidth="1.5" />
      {/* Spine */}
      <line x1="140" y1="30" x2="140" y2="95" stroke="hsl(270,60%,55%)" strokeWidth="2.5" />
      {/* Lines on right page */}
      <line x1="150" y1="45" x2="192" y2="45" stroke="hsl(270,40%,80%)" strokeWidth="1.5" />
      <line x1="150" y1="54" x2="192" y2="54" stroke="hsl(270,40%,80%)" strokeWidth="1.5" />
      <line x1="150" y1="63" x2="185" y2="63" stroke="hsl(270,40%,80%)" strokeWidth="1.5" />
      <line x1="150" y1="72" x2="192" y2="72" stroke="hsl(270,40%,80%)" strokeWidth="1.5" />
      <line x1="150" y1="81" x2="175" y2="81" stroke="hsl(270,40%,80%)" strokeWidth="1.5" />
      {/* Text on left page */}
      <line x1="88" y1="45" x2="132" y2="45" stroke="hsl(270,40%,72%)" strokeWidth="1.5" />
      <line x1="88" y1="54" x2="132" y2="54" stroke="hsl(270,40%,72%)" strokeWidth="1.5" />
      <line x1="88" y1="63" x2="128" y2="63" stroke="hsl(270,40%,72%)" strokeWidth="1.5" />
      <line x1="88" y1="72" x2="132" y2="72" stroke="hsl(270,40%,72%)" strokeWidth="1.5" />
      {/* Pencil */}
      <rect x="220" y="25" width="10" height="70" rx="3" fill="hsl(40,90%,65%)" transform="rotate(-20 225 60)" />
      <polygon points="220,89 230,89 225,100" fill="hsl(25,60%,55%)" transform="rotate(-20 225 94)" />
      <rect x="220" y="25" width="10" height="8" rx="3" fill="hsl(0,0%,80%)" transform="rotate(-20 225 29)" />
      {/* Stars */}
      <text x="240" y="40" fontSize="18" fill="hsl(40,90%,65%)" opacity=".6">★</text>
      <text x="50" y="50" fontSize="14" fill="hsl(270,60%,65%)" opacity=".5">✨</text>
      <text x="60" y="100" fontSize="10" fill="hsl(270,60%,55%)" opacity=".4">✏</text>
    </svg>,

    // 3 — Community Transformation (school / library building)
    <svg key={3} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(30,60%,96%)" />
      {/* Sky */}
      <rect width="320" height="70" fill="hsl(200,80%,94%)" />
      {/* Sun */}
      <circle cx="260" cy="28" r="18" fill="hsl(40,95%,70%)" opacity=".8" />
      <circle cx="260" cy="28" r="13" fill="hsl(40,95%,80%)" />
      {/* Clouds */}
      <ellipse cx="80" cy="20" rx="30" ry="12" fill="white" opacity=".9" />
      <ellipse cx="100" cy="15" rx="20" ry="10" fill="white" opacity=".9" />
      {/* Building */}
      <rect x="85" y="40" width="150" height="80" rx="3" fill="hsl(30,50%,80%)" />
      <rect x="85" y="40" width="150" height="15" rx="3" fill="hsl(30,60%,70%)" />
      {/* Roof triangle */}
      <polygon points="75,40 160,10 245,40" fill="hsl(0,60%,60%)" />
      <polygon points="80,40 160,15 240,40" fill="hsl(0,55%,68%)" />
      {/* Flag */}
      <line x1="160" y1="2" x2="160" y2="15" stroke="hsl(0,0%,50%)" strokeWidth="1.5" />
      <rect x="160" y="2" width="14" height="8" fill="hsl(120,60%,50%)" rx="1" />
      {/* Door */}
      <rect x="140" y="85" width="40" height="35" rx="4" fill="hsl(30,70%,55%)" />
      <circle cx="155" cy="105" r="2.5" fill="hsl(40,90%,65%)" />
      {/* Windows */}
      <rect x="95" y="60" width="25" height="22" rx="3" fill="hsl(200,80%,80%)" />
      <line x1="107" y1="60" x2="107" y2="82" stroke="hsl(200,60%,60%)" strokeWidth="1" />
      <line x1="95" y1="71" x2="120" y2="71" stroke="hsl(200,60%,60%)" strokeWidth="1" />
      <rect x="200" y="60" width="25" height="22" rx="3" fill="hsl(200,80%,80%)" />
      <line x1="212" y1="60" x2="212" y2="82" stroke="hsl(200,60%,60%)" strokeWidth="1" />
      <line x1="200" y1="71" x2="225" y2="71" stroke="hsl(200,60%,60%)" strokeWidth="1" />
      {/* Sign */}
      <rect x="105" y="42" width="110" height="10" rx="2" fill="hsl(30,70%,55%)" />
      <text x="108" y="51" fontSize="7" fill="white" fontWeight="bold" letterSpacing="0.5">COMMUNITY RESOURCE CENTRE</text>
      {/* Ground */}
      <rect x="0" y="110" width="320" height="10" fill="hsl(120,40%,65%)" />
      <ellipse cx="80" cy="110" rx="20" ry="5" fill="hsl(120,50%,55%)" />
      <ellipse cx="240" cy="110" rx="20" ry="5" fill="hsl(120,50%,55%)" />
    </svg>,

    // 4 — Official Registration (document / seal)
    <svg key={4} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(215,60%,97%)" />
      {/* Document */}
      <rect x="90" y="10" width="140" height="100" rx="6" fill="white" stroke="hsl(215,40%,80%)" strokeWidth="1.5" />
      <rect x="90" y="10" width="140" height="20" rx="6" fill="hsl(215,70%,55%)" />
      <text x="116" y="25" fontSize="8" fill="white" fontWeight="bold" letterSpacing="0.5">OFFICIAL CERTIFICATE</text>
      {/* Lines */}
      <line x1="104" y1="42" x2="216" y2="42" stroke="hsl(215,30%,80%)" strokeWidth="1.5" />
      <line x1="104" y1="52" x2="216" y2="52" stroke="hsl(215,30%,80%)" strokeWidth="1.5" />
      <line x1="104" y1="62" x2="200" y2="62" stroke="hsl(215,30%,80%)" strokeWidth="1.5" />
      <line x1="104" y1="72" x2="216" y2="72" stroke="hsl(215,30%,80%)" strokeWidth="1.5" />
      {/* Seal */}
      <circle cx="185" cy="90" r="16" fill="hsl(40,90%,65%)" opacity=".9" />
      <circle cx="185" cy="90" r="12" fill="hsl(40,90%,75%)" />
      <circle cx="185" cy="90" r="8" fill="hsl(40,80%,85%)" />
      <text x="180" y="94" fontSize="8" fill="hsl(40,70%,35%)" fontWeight="bold">✓</text>
      {/* Stars */}
      <text x="40" y="50" fontSize="20" fill="hsl(215,70%,60%)" opacity=".2">⚖</text>
      <text x="250" y="70" fontSize="20" fill="hsl(215,70%,60%)" opacity=".2">📋</text>
      {/* Ribbon */}
      <path d="M104 95 Q115 88 126 95 L120 110 L104 95Z" fill="hsl(215,70%,55%)" />
      <path d="M104 95 Q115 102 126 95 L120 110 L104 95Z" fill="hsl(215,80%,65%)" />
    </svg>,

    // 5 — First Learning Centre (classroom interior)
    <svg key={5} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(152,50%,96%)" />
      {/* Room floor */}
      <rect x="0" y="95" width="320" height="25" fill="hsl(30,40%,85%)" />
      {/* Blackboard */}
      <rect x="60" y="15" width="200" height="65" rx="4" fill="hsl(152,30%,25%)" />
      <rect x="66" y="20" width="188" height="55" rx="2" fill="hsl(152,30%,20%)" />
      {/* Chalk writing */}
      <text x="90" y="42" fontSize="9" fill="white" opacity=".8" fontFamily="monospace">2 + 2 = 4</text>
      <text x="90" y="57" fontSize="9" fill="white" opacity=".7" fontFamily="monospace">A B C D E F</text>
      <text x="90" y="68" fontSize="8" fill="hsl(152,70%,70%)" opacity=".8" fontFamily="monospace">Gully Classes ♥</text>
      {/* Board frame */}
      <rect x="60" y="78" width="200" height="6" rx="2" fill="hsl(30,60%,65%)" />
      {/* Chalk tray */}
      <rect x="63" y="82" width="194" height="4" rx="1" fill="hsl(30,50%,78%)" />
      {/* Chalk pieces */}
      <rect x="70" y="83" width="8" height="2" rx="1" fill="white" />
      <rect x="82" y="83" width="8" height="2" rx="1" fill="hsl(40,90%,75%)" />
      {/* Desks */}
      <rect x="30" y="95" width="55" height="6" rx="2" fill="hsl(30,60%,70%)" />
      <rect x="38" y="101" width="5" height="14" rx="1" fill="hsl(30,50%,60%)" />
      <rect x="73" y="101" width="5" height="14" rx="1" fill="hsl(30,50%,60%)" />
      <rect x="135" y="95" width="55" height="6" rx="2" fill="hsl(30,60%,70%)" />
      <rect x="143" y="101" width="5" height="14" rx="1" fill="hsl(30,50%,60%)" />
      <rect x="178" y="101" width="5" height="14" rx="1" fill="hsl(30,50%,60%)" />
      <rect x="240" y="95" width="55" height="6" rx="2" fill="hsl(30,60%,70%)" />
      <rect x="248" y="101" width="5" height="14" rx="1" fill="hsl(30,50%,60%)" />
      <rect x="283" y="101" width="5" height="14" rx="1" fill="hsl(30,50%,60%)" />
      {/* Students (simple silhouettes) */}
      <circle cx="55" cy="93" r="5" fill="hsl(30,60%,55%)" />
      <circle cx="160" cy="93" r="5" fill="hsl(152,50%,45%)" />
      <circle cx="265" cy="93" r="5" fill="hsl(215,60%,55%)" />
    </svg>,

    // 6 — Women Empowerment (floral/mehndi pattern)
    <svg key={6} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(340,60%,97%)" />
      {/* Central mandala / henna motif */}
      <circle cx="160" cy="60" r="50" fill="none" stroke="hsl(340,60%,75%)" strokeWidth="1" opacity=".3" />
      <circle cx="160" cy="60" r="38" fill="none" stroke="hsl(340,60%,70%)" strokeWidth="1" opacity=".4" />
      <circle cx="160" cy="60" r="26" fill="hsl(340,60%,95%)" stroke="hsl(340,60%,70%)" strokeWidth="1.5" />
      {/* Petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 160 + 38 * Math.cos(rad);
        const y = 60 + 38 * Math.sin(rad);
        return <ellipse key={i} cx={x} cy={y} rx="8" ry="6"
          fill="hsl(340,70%,80%)" stroke="hsl(340,60%,65%)"
          strokeWidth="1" opacity=".7"
          transform={`rotate(${angle},${x},${y})`} />;
      })}
      {/* Inner flower */}
      <circle cx="160" cy="60" r="14" fill="hsl(340,70%,85%)" />
      <circle cx="160" cy="60" r="7" fill="hsl(340,80%,65%)" />
      <circle cx="160" cy="60" r="3" fill="white" />
      {/* Corner decorations */}
      <path d="M20 10 Q50 10 50 40 Q50 10 80 10" stroke="hsl(340,60%,70%)" strokeWidth="1.5" fill="none" opacity=".5" />
      <path d="M300 10 Q270 10 270 40 Q270 10 240 10" stroke="hsl(340,60%,70%)" strokeWidth="1.5" fill="none" opacity=".5" />
      <path d="M20 110 Q50 110 50 80 Q50 110 80 110" stroke="hsl(340,60%,70%)" strokeWidth="1.5" fill="none" opacity=".5" />
      <path d="M300 110 Q270 110 270 80 Q270 110 240 110" stroke="hsl(340,60%,70%)" strokeWidth="1.5" fill="none" opacity=".5" />
      {/* Dots border */}
      {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300].map((x, i) =>
        <circle key={i} cx={x} cy={5} r="2" fill="hsl(340,60%,75%)" opacity=".4" />
      )}
    </svg>,

    // 7 — Media Recognition (newspaper)
    <svg key={7} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(45,40%,96%)" />
      {/* Newspaper */}
      <rect x="40" y="10" width="240" height="100" rx="4" fill="hsl(45,20%,98%)" stroke="hsl(45,30%,80%)" strokeWidth="1.5" />
      {/* Header bar */}
      <rect x="40" y="10" width="240" height="22" rx="4" fill="hsl(215,70%,25%)" />
      <text x="68" y="25" fontSize="11" fill="white" fontWeight="bold" letterSpacing="1">MID-DAY  ·  INDIA'S DAILY</text>
      {/* Stars */}
      <text x="48" y="26" fontSize="10" fill="hsl(40,90%,65%)">★</text>
      <text x="258" y="26" fontSize="10" fill="hsl(40,90%,65%)">★</text>
      {/* Headline */}
      <text x="50" y="46" fontSize="8" fill="hsl(215,80%,45%)" fontWeight="bold" letterSpacing="0.3">GULLY CLASSES FOUNDATION REACHES</text>
      <text x="50" y="56" fontSize="8" fill="hsl(215,80%,45%)" fontWeight="bold" letterSpacing="0.3">THOUSANDS OF UNDERPRIVILEGED KIDS</text>
      {/* Columns */}
      <rect x="50" y="65" width="68" height="5" rx="1" fill="hsl(45,20%,70%)" />
      <rect x="50" y="73" width="68" height="5" rx="1" fill="hsl(45,20%,70%)" />
      <rect x="50" y="81" width="60" height="5" rx="1" fill="hsl(45,20%,70%)" />
      <rect x="50" y="89" width="68" height="5" rx="1" fill="hsl(45,20%,70%)" />
      <line x1="128" y1="62" x2="128" y2="102" stroke="hsl(45,30%,80%)" strokeWidth="1" />
      {/* Photo placeholder */}
      <rect x="136" y="62" width="72" height="40" rx="2" fill="hsl(215,40%,88%)" />
      <text x="166" y="86" fontSize="20" fill="hsl(215,40%,70%)" opacity=".6">📸</text>
      <line x1="218" y1="62" x2="218" y2="102" stroke="hsl(45,30%,80%)" strokeWidth="1" />
      <rect x="226" y="65" width="46" height="5" rx="1" fill="hsl(45,20%,70%)" />
      <rect x="226" y="73" width="46" height="5" rx="1" fill="hsl(45,20%,70%)" />
      <rect x="226" y="81" width="40" height="5" rx="1" fill="hsl(45,20%,70%)" />
    </svg>,

    // 8 — Gully Stray Care (paw prints + animals)
    <svg key={8} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(30,70%,96%)" />
      {/* Grass */}
      <ellipse cx="160" cy="118" rx="160" ry="20" fill="hsl(120,45%,80%)" />
      {/* Dog silhouette */}
      <ellipse cx="140" cy="85" rx="28" ry="16" fill="hsl(30,50%,70%)" />
      <ellipse cx="165" cy="80" rx="14" ry="12" fill="hsl(30,50%,70%)" />
      <circle cx="175" cy="74" r="10" fill="hsl(30,55%,65%)" />
      {/* Ear */}
      <ellipse cx="170" cy="66" rx="5" ry="8" fill="hsl(30,60%,60%)" transform="rotate(-15 170 66)" />
      {/* Eye */}
      <circle cx="178" cy="72" r="2.5" fill="hsl(30,30%,25%)" />
      <circle cx="179" cy="71" r="1" fill="white" />
      {/* Nose */}
      <ellipse cx="184" cy="76" rx="3" ry="2" fill="hsl(0,0%,30%)" />
      {/* Tail */}
      <path d="M112 82 Q95 70 100 58" stroke="hsl(30,50%,70%)" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Legs */}
      <rect x="120" y="97" width="8" height="18" rx="4" fill="hsl(30,45%,65%)" />
      <rect x="133" y="97" width="8" height="18" rx="4" fill="hsl(30,45%,65%)" />
      <rect x="148" y="97" width="8" height="18" rx="4" fill="hsl(30,45%,65%)" />
      <rect x="161" y="97" width="8" height="18" rx="4" fill="hsl(30,45%,65%)" />
      {/* Paw prints */}
      <circle cx="60" cy="90" r="5" fill="hsl(0,60%,70%)" opacity=".5" />
      <circle cx="55" cy="83" r="3" fill="hsl(0,60%,70%)" opacity=".4" />
      <circle cx="62" cy="82" r="3" fill="hsl(0,60%,70%)" opacity=".4" />
      <circle cx="69" cy="84" r="3" fill="hsl(0,60%,70%)" opacity=".4" />
      <circle cx="230" cy="95" r="5" fill="hsl(0,60%,70%)" opacity=".5" />
      <circle cx="225" cy="88" r="3" fill="hsl(0,60%,70%)" opacity=".4" />
      <circle cx="232" cy="87" r="3" fill="hsl(0,60%,70%)" opacity=".4" />
      <circle cx="239" cy="89" r="3" fill="hsl(0,60%,70%)" opacity=".4" />
      {/* Heart above */}
      <text x="155" y="55" fontSize="28" fill="hsl(0,80%,65%)" opacity=".4">♥</text>
    </svg>,

    // 9 — International Collaboration (globe / river)
    <svg key={9} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(210,60%,95%)" />
      {/* Globe */}
      <circle cx="90" cy="60" r="45" fill="hsl(210,70%,80%)" stroke="hsl(210,60%,60%)" strokeWidth="1.5" />
      <ellipse cx="90" cy="60" rx="20" ry="45" fill="none" stroke="hsl(210,60%,60%)" strokeWidth="1" opacity=".5" />
      <ellipse cx="90" cy="60" rx="45" ry="15" fill="none" stroke="hsl(210,60%,60%)" strokeWidth="1" opacity=".5" />
      <ellipse cx="90" cy="60" rx="45" ry="28" fill="none" stroke="hsl(210,60%,60%)" strokeWidth="1" opacity=".4" />
      {/* Continents (simplified) */}
      <ellipse cx="80" cy="48" rx="14" ry="9" fill="hsl(120,45%,65%)" opacity=".7" />
      <ellipse cx="100" cy="65" rx="10" ry="7" fill="hsl(120,45%,65%)" opacity=".6" />
      <ellipse cx="72" cy="68" rx="7" ry="5" fill="hsl(120,45%,65%)" opacity=".6" />
      {/* Belgium flag colors simplified */}
      <rect x="210" y="20" width="18" height="12" rx="2" fill="hsl(0,0%,20%)" />
      <rect x="216" y="20" width="6" height="12" fill="hsl(40,90%,55%)" />
      <rect x="222" y="20" width="6" height="12" rx="2" fill="hsl(0,80%,45%)" />
      <text x="205" y="40" fontSize="7" fill="hsl(215,60%,40%)" fontWeight="bold">Belgium</text>
      {/* India flag colors simplified */}
      <rect x="210" y="70" width="18" height="12" rx="2" fill="hsl(30,90%,55%)" />
      <rect x="210" y="74" width="18" height="4" fill="white" />
      <rect x="210" y="78" width="18" height="4" rx="2" fill="hsl(120,60%,35%)" />
      <text x="208" y="90" fontSize="7" fill="hsl(215,60%,40%)" fontWeight="bold">India</text>
      {/* Connector / handshake line */}
      <path d="M135 60 Q172 40 210 32" stroke="hsl(215,70%,55%)" strokeWidth="1.5" strokeDasharray="5 4" opacity=".7" />
      <path d="M135 60 Q172 75 210 78" stroke="hsl(120,60%,45%)" strokeWidth="1.5" strokeDasharray="5 4" opacity=".7" />
      {/* River wave */}
      <path d="M150 100 Q180 90 210 100 Q240 110 270 100" stroke="hsl(210,70%,55%)" strokeWidth="2.5" fill="none" opacity=".5" strokeLinecap="round" />
      <path d="M155 108 Q185 98 215 108 Q245 118 275 108" stroke="hsl(210,70%,65%)" strokeWidth="2" fill="none" opacity=".4" strokeLinecap="round" />
      <text x="178" y="115" fontSize="7" fill="hsl(210,60%,40%)" opacity=".7">Mithi River</text>
    </svg>,

    // 10 — Award & Appreciation (trophy)
    <svg key={10} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="320" height="120" fill="hsl(40,80%,97%)" />
      {/* Confetti */}
      {[[50, 20], [80, 10], [120, 30], [200, 15], [240, 25], [280, 12], [30, 60], [290, 55], [60, 90], [280, 80]].map(([cx, cy], i) => (
        <rect key={i} x={cx} y={cy} width="6" height="6" rx="1"
          fill={["hsl(0,80%,65%)", "hsl(40,90%,60%)", "hsl(120,60%,55%)", "hsl(215,80%,60%)", "hsl(270,70%,65%)"][i % 5]}
          opacity=".6" transform={`rotate(${i * 37},${cx + 3},${cy + 3})`} />
      ))}
      {/* Stars around */}
      <text x="48" y="70" fontSize="16" fill="hsl(40,90%,60%)" opacity=".6">★</text>
      <text x="248" y="70" fontSize="16" fill="hsl(40,90%,60%)" opacity=".6">★</text>
      <text x="38" y="40" fontSize="10" fill="hsl(40,90%,60%)" opacity=".4">✦</text>
      <text x="268" y="40" fontSize="10" fill="hsl(40,90%,60%)" opacity=".4">✦</text>
      {/* Trophy cup */}
      <path d="M130 20 L190 20 L185 75 Q160 85 135 75 Z" fill="hsl(40,90%,65%)" />
      <path d="M130 20 L135 75 Q160 85 185 75 L190 20 Z" fill="hsl(40,85%,72%)" />
      {/* Handles */}
      <path d="M130 28 Q110 28 110 50 Q110 68 130 65" stroke="hsl(40,85%,58%)" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M190 28 Q210 28 210 50 Q210 68 190 65" stroke="hsl(40,85%,58%)" strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* Trophy lid */}
      <rect x="125" y="15" width="70" height="10" rx="5" fill="hsl(40,85%,58%)" />
      {/* Star on trophy */}
      <text x="148" y="55" fontSize="22" fill="hsl(40,70%,45%)">★</text>
      {/* Stem */}
      <rect x="152" y="80" width="16" height="18" rx="2" fill="hsl(40,85%,58%)" />
      {/* Base */}
      <rect x="132" y="98" width="56" height="12" rx="4" fill="hsl(40,80%,55%)" />
      {/* Shine */}
      <path d="M142 25 Q148 20 150 30" stroke="white" strokeWidth="2" opacity=".6" strokeLinecap="round" />
      {/* FPJ text */}
      <text x="88" y="115" fontSize="8" fill="hsl(40,60%,45%)" fontWeight="bold">Free Press Journal · Angels of Mumbai</text>
    </svg>,
  ];

  return (
    <div className="w-full h-full overflow-hidden rounded-b-2xl">
      {illos[index] ?? null}
    </div>
  );
};

// ─── Unique year labels for timeline (deduplicated but ordered) ─────────────
const timelineYears = Array.from(new Set(timeline.map((m) => m.year)));

// ─── Premium Horizontal Milestone Carousel ─────────────────────────────────
function MilestoneScrollStory() {
  const total = timeline.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragDelta = useRef(0);
  const snapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const yearStripRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      setActiveIndex(clamped);
    },
    [total]
  );

  const scheduleSnap = useCallback(
    (targetIdx: number) => {
      if (snapTimer.current) clearTimeout(snapTimer.current);
      snapTimer.current = setTimeout(() => goTo(targetIdx), 80);
    },
    [goTo]
  );

  // Wheel → horizontal navigation
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let accumulated = 0;
    const onWheel = (e: WheelEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      e.preventDefault();
      accumulated += e.deltaX || e.deltaY;
      if (accumulated > 60) { accumulated = 0; scheduleSnap(activeIndex + 1); }
      else if (accumulated < -60) { accumulated = 0; scheduleSnap(activeIndex - 1); }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [activeIndex, scheduleSnap]);

  // Pointer drag
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragDelta.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, []);
  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    dragDelta.current = e.clientX - dragStartX.current;
  }, [isDragging]);
  const onPointerUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    const delta = dragDelta.current;
    if (Math.abs(delta) > 50) goTo(activeIndex + (delta < 0 ? 1 : -1));
    dragDelta.current = 0;
  }, [isDragging, activeIndex, goTo]);

  const getCardProps = (i: number) => {
    const offset = i - activeIndex;
    const absOffset = Math.abs(offset);
    if (absOffset > 2) return null;
    const isActive = offset === 0;
    const isSide = absOffset === 1;
    return {
      offset,
      isActive,
      isSide,
      scale: isActive ? 1 : isSide ? 0.88 : 0.74,
      opacity: isActive ? 1 : isSide ? 0.52 : 0.22,
      zIndex: isActive ? 10 : isSide ? 5 : 1,
    };
  };

  const activeYear = timeline[activeIndex].year;
  const progressPct = ((activeIndex + 1) / total) * 100;

  // Scroll the year strip so active year is visible
  useEffect(() => {
    const strip = yearStripRef.current;
    if (!strip) return;
    const activeEl = strip.querySelector<HTMLElement>(`[data-year="${activeYear}"]`);
    if (activeEl) {
      const stripRect = strip.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      const scrollLeft = strip.scrollLeft + (elRect.left - stripRect.left) - stripRect.width / 2 + elRect.width / 2;
      strip.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [activeYear]);

  return (
    <div className="relative w-full overflow-hidden pb-12">
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-[80px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 bg-secondary/6 rounded-full blur-[80px]" />

      {/* ── Arrow row ── */}
      <div className="flex items-center justify-center gap-5 mb-6 px-4">
        <button
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous milestone"
          className="w-10 h-10 rounded-full border border-border bg-white/80 flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Step & year badge */}
        <div className="flex items-center gap-2 select-none">
          <span className="text-xs text-muted-foreground/60 tabular-nums font-medium">
            {String(activeIndex + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
          </span>
          <motion.span
            key={activeYear}
            initial={{ opacity: 0, y: -6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold rounded-full uppercase tracking-wider min-w-[70px] text-center"
          >
            {activeYear}
          </motion.span>
        </div>

        <button
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === total - 1}
          aria-label="Next milestone"
          className="w-10 h-10 rounded-full border border-border bg-white/80 flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* ── Carousel track ── */}
      <div
        ref={trackRef}
        className="relative flex items-center justify-center select-none"
        style={{ height: "300px", cursor: isDragging ? "grabbing" : "grab" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {timeline.map((milestone, i) => {
          const props = getCardProps(i);
          if (!props) return null;
          const { offset, isActive, isSide, scale, opacity, zIndex } = props;

          const cardW = "min(88vw, 370px)";
          const gap = 28;
          const translateX = `calc(${offset} * (${cardW} + ${gap}px))`;

          return (
            <motion.div
              key={i}
              className="absolute"
              animate={{ x: translateX, scale, opacity, zIndex }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              style={{ width: cardW, pointerEvents: isActive ? "auto" : "none" }}
            >
              {/* Outer glow for active */}
              {isActive && (
                <div className="absolute -inset-1.5 bg-gradient-to-br from-primary/25 to-secondary/15 rounded-2xl blur-xl opacity-60" />
              )}

              <div
                className={`relative rounded-2xl flex flex-col overflow-hidden transition-shadow duration-500 ${isActive
                  ? "shadow-2xl shadow-primary/15 border border-white/50"
                  : isSide
                    ? "shadow-lg shadow-black/8 border border-white/30"
                    : "shadow-md border border-white/20"
                  }`}
                style={{
                  background: "rgba(255,255,255,0.88)",
                  backdropFilter: "blur(12px)",
                }}
              >
                {/* Card content top section */}
                <div className="px-6 pt-6 pb-4 flex flex-col gap-3 flex-shrink-0">
                  {/* Year pill */}
                  <span className="self-start px-2.5 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest">
                    {milestone.year}
                  </span>

                  {/* Icon + title */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white shadow-md shadow-primary/25 shrink-0">
                      <milestone.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold font-display text-foreground leading-tight">
                      {milestone.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-[13px] leading-relaxed line-clamp-3">
                    {milestone.description}
                  </p>

                  {/* Active accent bar */}
                  {isActive && (
                    <div className="h-0.5 w-12 rounded-full bg-gradient-to-r from-primary to-secondary opacity-80" />
                  )}
                </div>


              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Bottom indicator ── */}
      <div className="flex flex-col items-center gap-4 mt-4 px-4">

        {/* Progress dots */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {timeline.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to milestone ${i + 1}`}
              className="focus:outline-none"
            >
              <motion.div
                animate={{
                  width: i === activeIndex ? 28 : 7,
                  backgroundColor: i === activeIndex ? "hsl(215,80%,45%)" : "hsl(210,30%,88%)",
                }}
                transition={{ duration: 0.35 }}
                className="h-2 rounded-full"
              />
            </button>
          ))}
        </div>

        {/* Year timeline strip */}
        <div className="w-full max-w-2xl">
          {/* Sliding progress bar */}
          <div className="relative h-1 bg-muted rounded-full overflow-hidden mb-3">
            <motion.div
              className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>

          {/* Year labels */}
          <div
            ref={yearStripRef}
            className="flex items-center gap-0 overflow-x-auto scrollbar-hide pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {timelineYears.map((yr, yi) => {
              const isYearActive = yr === activeYear;
              const isPast = timelineYears.indexOf(yr) < timelineYears.indexOf(activeYear);
              return (
                <div
                  key={yr}
                  className="flex items-center shrink-0"
                  data-year={yr}
                >
                  {yi > 0 && (
                    <div className={`w-6 md:w-10 h-px mx-1 rounded-full transition-all duration-500 ${isPast || isYearActive ? "bg-primary/50" : "bg-muted"}`} />
                  )}
                  <button
                    onClick={() => {
                      const firstIdx = timeline.findIndex((m) => m.year === yr);
                      if (firstIdx !== -1) goTo(firstIdx);
                    }}
                    className="relative flex flex-col items-center group focus:outline-none"
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums transition-all duration-400 ${isYearActive
                        ? "text-primary scale-110"
                        : isPast
                          ? "text-muted-foreground/70"
                          : "text-muted-foreground/40"
                        }`}
                    >
                      {yr}
                    </span>
                    {/* Active year underline pill */}
                    <motion.div
                      animate={{ opacity: isYearActive ? 1 : 0, scaleX: isYearActive ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-0.5 h-0.5 w-6 rounded-full bg-primary origin-center"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-muted-foreground/45 hidden md:block">
          Drag · scroll wheel · or use arrows to explore our journey
        </p>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function About() {
  return (
    <Layout>
      <Helmet>
        <title>About Us | Gully Classes Foundation</title>
        <meta name="description" content="Learn about Gully Classes Foundation, our mission, vision, and the team driving positive social impact in Mumbai through education and empowerment." />
        <meta name="keywords" content="About Gully Classes Foundation, NGO Mumbai, Abdul Munaf, NGO Leadership, Education Charity" />
        <link rel="canonical" href="https://www.gcfindia.in/about" />
        <meta property="og:title" content="About Us | Gully Classes Foundation" />
        <meta property="og:description" content="Learn about Gully Classes Foundation, our mission, vision, and the team driving positive social impact in Mumbai through education and empowerment." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.gcfindia.in/about" />
        <meta property="og:image" content="https://www.gcfindia.in/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | Gully Classes Foundation" />
        <meta name="twitter:description" content="Learn about Gully Classes Foundation, our mission, vision, and the team driving positive social impact in Mumbai through education and empowerment." />
        <meta name="twitter:image" content="https://www.gcfindia.in/og-image.png" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Gully Classes Foundation",
              "url": "https://www.gcfindia.in/about",
              "description": "Learn about Gully Classes Foundation, our mission, vision, and the team driving positive social impact in Mumbai through education and empowerment."
            }
          `}
        </script>
      
                <meta property="og:site_name" content="Gully Classes Foundation" />
            </Helmet>
      {/* Hero Section — full bleed image */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "480px" }}>
        {/* Full background image */}
        <img
          src={classroomTeaching}
          alt="Gully Classes Foundation classroom"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

        {/* Text over the image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 py-20"
          style={{ minHeight: "480px" }}
        >
          <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-sm font-semibold text-white mb-6 self-start">
            About Us
          </span>
          <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-4 max-w-lg">
            Together, We Create Change
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-md leading-relaxed">
            We work with communities to provide education, health awareness, and opportunities for a better tomorrow.
          </p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background overflow-hidden">
        <div className="container-tight">
          <div className="grid md:grid-cols-2 gap-8 relative">
            <div className="hidden md:block absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="hidden md:block absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              <div className="relative card-elevated p-8 border-t-4 border-primary">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4 flex items-center gap-2">
                  Our Mission
                  <Sparkles className="w-5 h-5 text-primary/40" />
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  To provide free, quality education to underprivileged children in
                  urban slums, empowering them with the knowledge, skills, and
                  confidence needed to break the cycle of poverty.
                </p>
                <div className="mt-6 flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-secondary/5 rounded-3xl rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              <div className="relative card-elevated p-8 border-t-4 border-secondary">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-secondary-dark" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  A world where every child, regardless of their socioeconomic
                  background, has equal access to quality education and the
                  opportunity to realize their full potential.
                </p>
                <div className="mt-6 flex items-center gap-1 text-secondary-dark font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer">
                  Our Impact <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding section-gradient relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48" />
        <div className="container-tight">
          <SectionTitle
            subtitle="What We Stand For"
            title="Our Core Values"
            description="The principles that guide everything we do at Gully Classes Foundation."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl hover:bg-white/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10"
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-tr from-primary to-primary-light rounded-2xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="container-tight">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
              Our Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
              Guiding the Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 justify-center max-w-5xl mx-auto">
            {/* Abdul Munaf Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-b from-primary/10 to-transparent rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative card-elevated p-8 text-center flex flex-col items-center h-full">
                <div className="relative mb-8 pt-4">
                  <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl mx-auto relative z-10">
                    <img src={founder} alt="Abdul Munaf" className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">Abdul Munaf</h3>
                <p className="text-primary font-semibold mb-6 uppercase tracking-wider text-sm">Founder & Director</p>
                <div className="relative mb-6">
                  <span className="absolute -top-4 -left-4 text-6xl text-primary/10 font-serif">"</span>
                  <blockquote className="text-muted-foreground text-base italic relative z-10 px-4">
                    Every child in the gullies of our cities carries dreams as big as the sky. Our job is simply to give them the tools to reach those dreams.
                  </blockquote>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                  Abdul Munaf founded Gully Classes Foundation to transform educational barriers into bridges for children in urban slums.
                </p>
              </div>
            </motion.div>

            {/* Majid Khan Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-b from-primary/10 to-transparent rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative card-elevated p-8 text-center flex flex-col items-center h-full">
                <div className="relative mb-8 pt-4">
                  <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl mx-auto relative z-10">
                    <img src={majidKhan} alt="Majid Khan" className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
                    <Award className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">Majid Khan</h3>
                <p className="text-primary font-semibold mb-6 uppercase tracking-wider text-sm">Director</p>
                <div className="relative mb-6">
                  <span className="absolute -top-4 -left-4 text-6xl text-primary/10 font-serif">"</span>
                  <blockquote className="text-muted-foreground text-base italic relative z-10 px-4">
                    Leadership is about empowering others to see their potential. We are building a foundation of strength and compassion.
                  </blockquote>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                  As a Director, Majid Khan brings strategic vision and operational excellence.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Milestones of Impact – Scroll Story ── */}
      <section className="section-gradient overflow-hidden">
        <div className="container-tight pt-16 pb-8">
          <SectionTitle
            subtitle="Our Journey"
            title="Milestones of Impact"
            description="Key moments that have shaped our organization's growth from a single room to a pan-India movement."
          />
        </div>
        <MilestoneScrollStory />
      </section>
    </Layout>
  );
}
