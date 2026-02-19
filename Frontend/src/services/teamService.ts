
import { supabase } from "@/lib/supabase";

export interface TeamMember {
    id?: string;
    name: string;
    role: string;
    team_type?: string;
    category: 'director' | 'advisory' | 'core' | 'volunteer' | 'young' | 'rajasthan';
    region: 'mumbai' | 'rajasthan';
    photo_url?: string;
    image_url: string;
    bio: string;
    social_linkedin?: string;
    social_twitter?: string;
    social_instagram?: string;
    social_facebook?: string;
    order?: number;
    display_order?: number;
}

export const getImageUrl = (url: string | undefined, width: number = 300) => {
    if (!url) return '';
    // If it's a Supabase Storage URL, we can use transformations if enabled
    // But basic resizing is done via query params usually for CDN
    // Supabase standard transformation: /object/public/bucket/file?width=300
    // Check if it looks like a supabase url
    if (url.includes('supabase.co/storage/v1/object/public')) {
        return `${url}?width=${width}&resize=cover&quality=80`;
    }
    return url;
};

export const teamService = {
    async getAllMembers() {
        const { data, error } = await supabase
            .from('team_members')
            .select('*')
            .order('display_order', { ascending: true });

        if (error) throw error;
        return data as TeamMember[];
    },

    async addMember(member: TeamMember) {
        const { data, error } = await supabase
            .from('team_members')
            .insert([member])
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateMember(id: string, updates: Partial<TeamMember>) {
        const { data, error } = await supabase
            .from('team_members')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async deleteMember(id: string) {
        const { error } = await supabase
            .from('team_members')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async uploadImage(file: File) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('team-photos')
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage
            .from('team-photos')
            .getPublicUrl(filePath);

        return data.publicUrl;
    }
};
