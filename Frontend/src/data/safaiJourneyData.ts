import changeIsUsLogo from "@/assets/change-is-us-logo.jpg";
import parchamLogo from "@/assets/parcham-logo.jpg";
import forFutureIndiaLogo from "@/assets/for-future-india.png";
import sparklingWingsLogo from "@/assets/sparkling-wings.png";
import junoonFoundationLogo from "@/assets/junoon-foundation.png";
import wagobaFoundationLogo from "@/assets/wagoba-foundation.png";
import seedsOfBanyanLogo from "@/assets/seeds-of-banyan.png";
import gcfLogo from "@/assets/g-c-f.jpg";
import gurukulSchoolLogo from "@/assets/gurukul-school-logo.png";
import environmentLifeLogo from "@/assets/environment-life-logo.png";
import chakachakDadarLogo from "@/assets/chakachak-dadar-logo.png";
import gullyClinicLogo from "@/assets/gully-clinic-logo.jpeg";
import govandiLogo from "@/assets/govandi-logo.jpeg";
import RootsLogo from "@/assets/Roots-logo.jpeg";
import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";
import aadarshLogo from "@/assets/Aadarsh-logo.png";
import bhumiLogo from "@/assets/bhumi-logo.png";
import aashrayLogo from "@/assets/aashray-logo.png";

export type CleanupCategory = 'Beach' | 'Garden' | 'Gully' | 'Lake' | 'Mangrove' | 'Railway Tracker';

export interface SafaiJourneyDay {
    day: number;
    date: string;
    category: CleanupCategory;
    locationName: string;
    locationLink?: string;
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
    'Ground': { border: 'border-amber-600', bg: 'bg-amber-50', text: 'text-amber-700', pin: 'bg-[#D97706]' }, // Brown/Earth
};

export const safaiJourneyData: SafaiJourneyDay[] = [
    { day: 1, date: "Apr 12, 2026", category: "Beach", locationName: "Velankanni Beach", locationLink: "https://maps.app.goo.gl/1AH7s17toVYUVqxC7", partner: "Ocean Owe Foundation", partnerLogo: oceanOweLogo, volunteers: 90, wasteCollectedKg: 500, coordinates: { x: 43, y: 10 }, status: 'completed' },
    { day: 2, date: "Apr 13, 2026", category: "Beach", locationName: "Uttan Beach", locationLink: "https://maps.app.goo.gl/CnqB4bzPU84ede2K8?g_st=ic", partner: "For Future India", partnerLogo: forFutureIndiaLogo, volunteers: 40, wasteCollectedKg: 300, coordinates: { x: 42, y: 16 }, status: 'completed' },
    { day: 3, date: "Apr 14, 2026", category: "Garden", locationName: "Dahisar", locationLink: "https://maps.app.goo.gl/QaM5W3RHZYg1btyB8", partner: "Sparkling wings", partnerLogo: sparklingWingsLogo, volunteers: 60, wasteCollectedKg: 300, coordinates: { x: 48, y: 14 }, status: 'completed' },
    { day: 4, date: "Apr 15, 2026", category: "Gully", locationName: "Borivali", locationLink: "https://maps.app.goo.gl/cFJjyP4t18uGx4Nv6?g_st=iw", partner: "Junoon Foundation", partnerLogo: junoonFoundationLogo, volunteers: 20, wasteCollectedKg: 300, coordinates: { x: 44, y: 14 }, status: 'completed' },
    { day: 5, date: "Apr 16, 2026", category: "Gully", locationName: "Malwani, Malad", locationLink: "https://maps.app.goo.gl/CmFZGys8GJa1JVpL8", partner: "Gurukul and ISM School", partnerLogo: gurukulSchoolLogo, volunteers: 90, wasteCollectedKg: 400, coordinates: { x: 42, y: 28 }, status: 'completed' },
    { day: 6, date: "Apr 17, 2026", category: "Beach", locationName: "Versova Beach", locationLink: "https://maps.app.goo.gl/NsojB9RK1QxRSQCJ6", partner: "Aashray Foundation", partnerLogo: aashrayLogo, volunteers: 20, wasteCollectedKg: 200, coordinates: { x: 40, y: 32 }, status: 'completed' },
    { day: 7, date: "Apr 18, 2026", category: "Beach", locationName: "Juhu Beach", locationLink: "https://www.google.com/maps/search/?api=1&query=Juhu+Beach+Mumbai", partner: "Bhumi Foundation", partnerLogo: bhumiLogo, volunteers: 60, wasteCollectedKg: 200, coordinates: { x: 41, y: 38 }, status: 'completed' },
    { day: 8, date: "Apr 19, 2026", category: "Garden", locationName: "Aarey", locationLink: "https://www.google.com/maps/search/?api=1&query=Aarey+Colony+Mumbai", partner: "Seeds of Banyan", partnerLogo: seedsOfBanyanLogo, volunteers: 90, wasteCollectedKg: 400, coordinates: { x: 54, y: 24 }, status: 'completed' },
    { day: 9, date: "Apr 20, 2026", category: "Lake", locationName: "Powai Lake", locationLink: "https://www.google.com/maps/search/?api=1&query=Powai+Lake+Mumbai", partner: "Powai Forum", volunteers: 30, wasteCollectedKg: 300, coordinates: { x: 62, y: 34 }, status: 'completed' },
    { day: 10, date: "Apr 21, 2026", category: "Garden", locationName: "Ghatkopar", locationLink: "https://www.google.com/maps/search/?api=1&query=Ghatkopar+Mumbai", partner: "Gully Classes", partnerLogo: gcfLogo, volunteers: 40, wasteCollectedKg: 200, coordinates: { x: 67, y: 45 }, status: 'completed' },
    { day: 11, date: "Apr 22, 2026", category: "Lake", locationName: "Thane", locationLink: "https://maps.app.goo.gl/ZA8iNcoC6a9pPVuHA", partner: "Thane Watch", volunteers: 30, wasteCollectedKg: 300, coordinates: { x: 65, y: 14 }, status: 'completed' },
    { day: 12, date: "Apr 23, 2026", category: "Gully", locationName: "Mumbra", locationLink: "https://maps.app.goo.gl/af2HYLPD9BjCa1Tq8", partner: "Parcham Foundation", partnerLogo: parchamLogo, volunteers: 40, wasteCollectedKg: 1000, coordinates: { x: 76, y: 22 }, status: 'completed' },
    { day: 13, date: "Apr 24, 2026", category: "Gully", locationName: "Mankhurd", locationLink: "https://www.google.com/maps/place/19%C2%B003'05.3%22N+72%C2%B056'04.4%22E/@19.0514789,72.9319752,17z/data=!3m1!4b1!4m4!3m3!8m2!3d19.0514789!4d72.9345501?hl=en&entry=ttu&g_ep=EgoyMDI2MDQyMC4wIKXMDSoASAFQAw%3D%3D", partner: "Kaarwan Foundation", volunteers: 40, wasteCollectedKg: 400, coordinates: { x: 71, y: 63 }, status: 'completed' },
    { day: 14, date: "Apr 25, 2026", category: "Gully", locationName: "Govandi", locationLink: "https://maps.app.goo.gl/SiobzFqiuQyQfDop9", partner: "Govandi Yuva Manch", partnerLogo: govandiLogo, volunteers: 60, wasteCollectedKg: 200, coordinates: { x: 67, y: 59 }, status: 'completed' },
    { day: 15, date: "Apr 26, 2026", category: "Mangrove", locationName: "Nerul", locationLink: "https://www.google.com/maps/search/?api=1&query=Nerul+Navi+Mumbai", partner: "Environment Life", partnerLogo: environmentLifeLogo, volunteers: 60, wasteCollectedKg: 500, coordinates: { x: 77, y: 56 }, status: 'completed' },
    { day: 16, date: "Apr 27, 2026", category: "Railway Tracker", locationName: "Kurla Railway Track", locationLink: "https://www.google.com/maps/search/?api=1&query=shop+no+28,+C+wing,+Galaxy+Apts+Rd,+near+buntar+bhavan,+Mumbai,+400070,+MH,+IN", partner: "Aadarsh Foundation", partnerLogo: aadarshLogo, volunteers: 60, wasteCollectedKg: 450, coordinates: { x: 61, y: 50 }, status: 'completed' },
    { day: 17, date: "Apr 28, 2026", category: "Gully", locationName: "Wadala", partner: "Wadala Citizens", volunteers: 50, wasteCollectedKg: 250, coordinates: { x: 55, y: 62 }, status: 'completed' },
    { day: 18, date: "Apr 29, 2026", category: "Gully", locationName: "Geeta Nagar", locationLink: "https://www.google.com/maps/search/?api=1&query=Geeta+Nagar+Colaba+Mumbai", partner: "Gully Clinic", partnerLogo: gullyClinicLogo, volunteers: 25, wasteCollectedKg: 300, coordinates: { x: 44, y: 92 }, status: 'completed' },
    { day: 19, date: "Apr 30, 2026", category: "Beach", locationName: "Girgaon Chowpatty", locationLink: "https://www.google.com/maps/search/?api=1&query=Girgaon+Chowpatty+Mumbai", partner: "Change is us", partnerLogo: changeIsUsLogo, volunteers: 50, wasteCollectedKg: 500, coordinates: { x: 43, y: 80 }, status: 'completed' },
    { day: 20, date: "May 1, 2026", category: "Beach", locationName: "Dadar Beach", locationLink: "https://maps.app.goo.gl/9AWFvf7ZqLqC5FsYA?g_st=ac", partner: "ChakaChak Dadar", partnerLogo: chakachakDadarLogo, volunteers: 80, wasteCollectedKg: 1000, coordinates: { x: 43, y: 56 }, status: 'completed' },
    { day: 21, date: "May 2, 2026", category: "Gully", locationName: "Mahim / Dharavi", locationLink: "https://maps.app.goo.gl/9AWFvf7ZqLqC5FsYA?g_st=ac", partner: "Roots of Kindness", partnerLogo: RootsLogo, volunteers: 40, wasteCollectedKg: 400, coordinates: { x: 47, y: 52 }, status: 'completed' },
    { day: 22, date: "May 3, 2026", category: "Mangrove", locationName: "Carter Road", locationLink: "https://www.google.com/maps/search/?api=1&query=Carter+Promenade+Bandra+West+Mumbai", partner: "Swach Vasundhara", volunteers: 40, wasteCollectedKg: 600, coordinates: { x: 41, y: 45 }, status: 'completed' },
    { day: 23, date: "May 16, 2026", category: "Gully", locationName: "Wadala", locationLink: "https://maps.app.goo.gl/HppxchbFwtA5f8n59?g_st=ac", partner: "Wadala Citizens", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 55, y: 62 }, status: 'upcoming' },
];