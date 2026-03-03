export type CleanupCategory = 'Beach' | 'Garden' | 'Gully' | 'Lake' | 'Mangrove' | 'Railway Tracker';

export interface SafaiJourneyDay {
    day: number;
    date: string;
    category: CleanupCategory;
    locationName: string;
    partner: string;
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
    { day: 1, date: "Oct 1, 2024", category: "Beach", locationName: "Uttam Beach", partner: "Utan Clean", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 22, y: 5 }, status: 'upcoming' },
    { day: 2, date: "Oct 2, 2024", category: "Beach", locationName: "Gorai Beach", partner: "Gorai Eco Club", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 24, y: 12 }, status: 'upcoming' },
    { day: 3, date: "Oct 3, 2024", category: "Gully", locationName: "Dahisar", partner: "Dahisar Locals", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 45, y: 10 }, status: 'upcoming' },
    { day: 4, date: "Oct 4, 2024", category: "Gully", locationName: "Borivali", partner: "Borivali Cleaners", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 42, y: 16 }, status: 'upcoming' },
    { day: 5, date: "Oct 5, 2024", category: "Gully", locationName: "Malwani (Malad)", partner: "Malwani Youth", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 30, y: 24 }, status: 'upcoming' },
    { day: 6, date: "Oct 6, 2024", category: "Beach", locationName: "Versova Beach", partner: "Versova Rescue", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 25, y: 35 }, status: 'upcoming' },
    { day: 7, date: "Oct 7, 2024", category: "Beach", locationName: "Juhu Beach", partner: "Juhu Citizens", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 28, y: 45 }, status: 'upcoming' },
    { day: 8, date: "Oct 8, 2024", category: "Garden", locationName: "Aarey", partner: "Save Aarey", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 55, y: 32 }, status: 'upcoming' },
    { day: 9, date: "Oct 9, 2024", category: "Lake", locationName: "Powai Lake", partner: "Powai Forum", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 65, y: 38 }, status: 'upcoming' },
    { day: 10, date: "Oct 10, 2024", category: "Gully", locationName: "Ghatkopar", partner: "Ghatkopar Friends", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 70, y: 48 }, status: 'upcoming' },
    { day: 11, date: "Oct 11, 2024", category: "Lake", locationName: "Thane", partner: "Thane Watch", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 82, y: 12 }, status: 'upcoming' },
    { day: 12, date: "Oct 12, 2024", category: "Gully", locationName: "Mumbra", partner: "Mumbra Youth", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 88, y: 22 }, status: 'upcoming' },
    { day: 13, date: "Oct 13, 2024", category: "Garden", locationName: "Vashi", partner: "Vashi Guardians", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 85, y: 55 }, status: 'upcoming' },
    { day: 14, date: "Oct 14, 2024", category: "Gully", locationName: "Mankhurd", partner: "Mankhurd Rising", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 75, y: 58 }, status: 'upcoming' },
    { day: 15, date: "Oct 15, 2024", category: "Gully", locationName: "Govandi", partner: "Govandi Stars", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 68, y: 56 }, status: 'upcoming' },
    { day: 16, date: "Oct 16, 2024", category: "Railway Tracker", locationName: "Kurla Railway Track", partner: "Railway Vols", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 60, y: 52 }, status: 'upcoming' },
    { day: 17, date: "Oct 17, 2024", category: "Gully", locationName: "Wadala", partner: "Wadala Citizens", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 55, y: 65 }, status: 'upcoming' },
    { day: 18, date: "Oct 18, 2024", category: "Gully", locationName: "Geeta Nagar", partner: "Colaba Trust", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 45, y: 95 }, status: 'upcoming' },
    { day: 19, date: "Oct 19, 2024", category: "Beach", locationName: "Girgaon Chowpatty", partner: "Girgaon Clean", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 42, y: 88 }, status: 'upcoming' },
    { day: 20, date: "Oct 20, 2024", category: "Beach", locationName: "Dadar Beach", partner: "Dadar Parsi", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 38, y: 75 }, status: 'upcoming' },
    { day: 21, date: "Oct 21, 2024", category: "Gully", locationName: "Mahim Dharavi", partner: "Dharavi Hope", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 42, y: 65 }, status: 'upcoming' },
    { day: 22, date: "Oct 22, 2024", category: "Garden", locationName: "Carter Road", partner: "Carter Cleaners", volunteers: 0, wasteCollectedKg: 0, coordinates: { x: 26, y: 55 }, status: 'upcoming' }
];
