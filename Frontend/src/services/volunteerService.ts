import { supabase } from "@/lib/supabase";

export const fetchTotalVolunteerCount = async (): Promise<number> => {
    try {
        // 1. Get count from safai_yatra_registrations
        const { count: pCount, error: pError } = await supabase
            .from('safai_yatra_registrations')
            .select('*', { count: 'exact', head: true });

        if (pError) throw pError;

        // 2. Get count from volunteers
        const { count: fCount, error: fError } = await supabase
            .from('volunteers')
            .select('*', { count: 'exact', head: true })
            .ilike('interest', '%Safai Yatra%');

        if (fError) throw fError;

        const total = (pCount || 0) + (fCount || 0);
        return total > 53 ? total : 53; // Base minimum logic from backend
    } catch (error) {
        console.error("Error fetching volunteer counts from Supabase:", error);
        return 53; // Fallback
    }
};
