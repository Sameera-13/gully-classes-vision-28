
import { supabase } from "@/lib/supabase";

export interface TeamMember {
    id?: string;
    name: string;
    role: string;
    category: 'director' | 'advisory' | 'core' | 'volunteer' | 'young';
    region: 'mumbai' | 'rajasthan';
    image_url: string;
    bio: string;
    social_linkedin?: string;
    social_twitter?: string;
    social_instagram?: string;
    social_facebook?: string;
    order?: number;
}

export const teamService = {
    async getAllMembers() {
        const { data, error } = await supabase
            .from('team_members')
            .select('*')
            .order('order', { ascending: true });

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
