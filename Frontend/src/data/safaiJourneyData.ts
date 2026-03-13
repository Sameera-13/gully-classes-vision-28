import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";
import forFutureIndiaLogo from "@/assets/for-future-india.png";
import sparklingWingsLogo from "@/assets/sparkling-wings.png";
import junoonFoundationLogo from "@/assets/junoon-foundation.jpg";
import wagobaFoundationLogo from "@/assets/wagoba-foundation.png";
import seedsOfBanyanLogo from "@/assets/seeds-of-banyan.png";
import gcfLogo from "@/assets/g-c-f.jpg";
import gurukulSchoolLogo from "@/assets/gurukul-school-logo.png";
// Using Data URI for ISM logo due to disk constraints
const ismSchoolLogo = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIwIiBmaWxsPSIjZThlZWYyIi8+PHBhdGggZD0iTTUwIDE1IEwyMCA4MCBIODAgWiIgZmlsbD0iIzMzNDE1NSIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iNTUiIHI9IjE1IiBmaWxsPSIjM2I4MmY2Ii8+PHRleHQgeD0iNTAiIHk9Ijk1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iOCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZTI5M2IiIHRleHQtYW5jaG9yPSJtaWRkbGUiPklTTSBTQ0hPT0w8L3RleHQ+PC9zdmc+";

export type CleanupCategory = 'Beach' | 'Garden' | 'Gully' | 'Lake' | 'Mangrove' | 'Railway Tracker';

export interface SafaiJourneyDay {
    day: number;
    date: string;
    category: CleanupCategory;
    locationName: string;
    partner: string;
    partnerLogo?: string;
    volunteers: number;
    wasteCollectedKg: number;
    coordinates: { x: number; y: number }; // Percentage 0-100 for map placement
    status: 'completed' | 'active' | 'upcoming';
}

export const categoryColors: Record<CleanupCategory, { border: string; bg: string; text: string; pin: string }> = {
    'Beach': { border: 'border-orange-500', bg: 'bg-white', text: 'text-orange-600', pin: 'bg-[#F97316]' }, // Saffron
    'Garden': { border: 'border-emerald-500', bg: 'bg-white', text: 'text-emerald-700', pin: 'bg-[#10B981]' }, // Green
    'Mangrove': { border: 'border-emerald-500', bg: 'bg-white', text: 'text-emerald-700', pin: 'bg-[#10B981]' }, // Green
    'Lake': { border: 'border-blue-500', bg: 'bg-white', text: 'text-blue-600', pin: 'bg-[#3B82F6]' }, // Blue
    'Gully': { border: 'border-orange-400', bg: 'bg-orange-50', text: 'text-orange-600', pin: 'bg-[#FB923C]' }, // Orange (Local)
    'Railway Tracker': { border: 'border-slate-500', bg: 'bg-slate-50', text: 'text-slate-600', pin: 'bg-[#64748B]' }, // Grey
};

export const safaiJourneyData: SafaiJourneyDay[] = [
    { day: 1, date: "Apr 12, 2026", category: "Beach", locationName: "Velankanni Beach", partner: "Ocean Owe Foundation", partnerLogo: oceanOweLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 43, y: 10 }, status: 'upcoming' },
    { day: 2, date: "Apr 13, 2026", category: "Beach", locationName: "Uttan Beach", partner: "For Future India", partnerLogo: forFutureIndiaLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 42, y: 16 }, status: 'upcoming' },
    { day: 3, date: "Apr 14, 2026", category: "Garden", locationName: "Dahisar", partner: "Sparkling wings", partnerLogo: sparklingWingsLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 48, y: 14 }, status: 'upcoming' },
    { day: 4, date: "Apr 15, 2026", category: "Gully", locationName: "Borivali", partner: "Junoon Foundation", partnerLogo: junoonFoundationLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 44, y: 14 }, status: 'upcoming' },
    { day: 5, date: "Apr 16, 2026", category: "Gully", locationName: "Malwani, Malad", partner: "ISM English School", partnerLogo: ismSchoolLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 42, y: 28 }, status: 'upcoming' },
    { day: 6, date: "Apr 17, 2026", category: "Beach", locationName: "Versova Beach", partner: "Wagoba Foundation", partnerLogo: wagobaFoundationLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 40, y: 32 }, status: 'upcoming' },
    { day: 7, date: "Apr 18, 2026", category: "Beach", locationName: "Juhu Beach", partner: "Juhu Citizens", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 41, y: 38 }, status: 'upcoming' },
    { day: 8, date: "Apr 19, 2026", category: "Garden", locationName: "Aarey", partner: "Seeds of Banyan", partnerLogo: seedsOfBanyanLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 54, y: 24 }, status: 'upcoming' },
    { day: 9, date: "Apr 20, 2026", category: "Lake", locationName: "Powai Lake", partner: "Powai Forum", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 62, y: 34 }, status: 'upcoming' },
    { day: 10, date: "Apr 21, 2026", category: "Garden", locationName: "Ghatkopar", partner: "Gully Classes", partnerLogo: gcfLogo, volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 67, y: 45 }, status: 'upcoming' },
    { day: 11, date: "Apr 22, 2026", category: "Lake", locationName: "Thane", partner: "Thane Watch", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 65, y: 14 }, status: 'upcoming' },
    { day: 12, date: "Apr 23, 2026", category: "Gully", locationName: "Mumbra", partner: "Mumbra Youth", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 76, y: 22 }, status: 'upcoming' },
    { day: 13, date: "Apr 24, 2026", category: "Gully", locationName: "Mankhurd", partner: "Mankhurd Rising", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 71, y: 63 }, status: 'upcoming' },
    { day: 14, date: "Apr 25, 2026", category: "Gully", locationName: "Govandi", partner: "Govandi Stars", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 67, y: 59 }, status: 'upcoming' },
    { day: 15, date: "Apr 26, 2026", category: "Mangrove", locationName: "Vashi Mangrove", partner: "Environment Life", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 77, y: 56 }, status: 'upcoming' },
    { day: 16, date: "Apr 27, 2026", category: "Railway Tracker", locationName: "Kurla Railway Track", partner: "Aadarsh Foundation", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 61, y: 50 }, status: 'upcoming' },
    { day: 17, date: "Apr 28, 2026", category: "Gully", locationName: "Wadala", partner: "Wadala Citizens", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 55, y: 62 }, status: 'upcoming' },
    { day: 18, date: "Apr 29, 2026", category: "Gully", locationName: "Geeta Nagar", partner: "Gully Clinic", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 44, y: 92 }, status: 'upcoming' },
    { day: 19, date: "Apr 30, 2026", category: "Beach", locationName: "Girgaon Chowpatty", partner: "Change is us", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 43, y: 80 }, status: 'upcoming' },
    { day: 20, date: "May 1, 2026", category: "Beach", locationName: "Dadar Beach", partner: "Dadar Parsi", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 43, y: 56 }, status: 'upcoming' },
    { day: 21, date: "May 2, 2026", category: "Gully", locationName: "Mahim / Dharavi", partner: "Dharavi Hope", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 47, y: 52 }, status: 'upcoming' },
    { day: 22, date: "May 3, 2026", category: "Mangrove", locationName: "Carter Road", partner: "Carter Cleaners", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 42, y: 46 }, status: 'upcoming' },
];  