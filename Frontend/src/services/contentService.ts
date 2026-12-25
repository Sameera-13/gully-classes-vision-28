
import { supabase } from "@/lib/supabase";
import fallbackBlogPosts from "@/data/fallbackBlogPosts.json";

export interface Event {
    id: string;
    created_at?: string;
    title: string;
    date: string;
    location: string;
    description: string;
    image_url?: string;
    status: 'upcoming' | 'completed';
}

export interface GalleryItem {
    id: string;
    created_at?: string;
    image_url: string;
    caption: string;
    description?: string;
    category: string;
}

export interface Message {
    id: string;
    created_at: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    read: boolean;
}

export interface BlogPost {
    id: string;
    created_at?: string;
    updated_at?: string;
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    category: 'Zakat' | 'Education' | 'Community Stories' | 'General' | 'Animal Welfare' | 'Environment' | 'Women Empowerment' | 'Celebrations' | string;
    featured_image?: string;
    status: 'draft' | 'published';
    meta_title?: string;
    meta_description?: string;
    meta_keywords?: string;
    author_name?: string;
    event_date?: string;
    publish_date?: string;
    gallery_images?: string[];
}

export const contentService = {
    // --- EVENTS ---
    async getEvents() {
        const { data, error } = await supabase
            .from('events')
            .select('*')
            .order('date', { ascending: true });
        if (error) throw error;
        return data as Event[];
    },

    async addEvent(event: Omit<Event, 'id' | 'created_at'>) {
        const { data, error } = await supabase
            .from('events')
            .insert(event)
            .select()
            .single();
        if (error) throw error;
        return data as Event;
    },

    async deleteEvent(id: string) {
        const { error } = await supabase.from('events').delete().eq('id', id);
        if (error) throw error;
    },

    // --- GALLERY ---
    async getGalleryItems() {
        const { data, error } = await supabase
            .from('gallery_items')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data as GalleryItem[];
    },

    async addGalleryItem(item: Omit<GalleryItem, 'id' | 'created_at'>) {
        const { data, error } = await supabase
            .from('gallery_items')
            .insert(item)
            .select()
            .single();
        if (error) throw error;
        return data as GalleryItem;
    },

    async deleteGalleryItem(id: string) {
        const { error } = await supabase.from('gallery_items').delete().eq('id', id);
        if (error) throw error;
    },

    // --- MESSAGES ---
    async getMessages() {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data as Message[];
    },

    async markMessageRead(id: string, read: boolean) {
        const { error } = await supabase
            .from('messages')
            .update({ read })
            .eq('id', id);
        if (error) throw error;
    },

    async deleteMessage(id: string) {
        const { error } = await supabase.from('messages').delete().eq('id', id);
        if (error) throw error;
    },

    // --- BLOGS ---
    async getBlogPosts(publishedOnly = true) {
        try {
            let query = supabase
                .from('blog_posts')
                .select('*')
                .order('created_at', { ascending: false });

            if (publishedOnly) {
                query = query.eq('status', 'published');
            }

            const { data, error } = await query;
            if (error) throw error;
            if (data && data.length > 0) {
                return data as BlogPost[];
            }
            if (publishedOnly) {
                return fallbackBlogPosts as BlogPost[];
            }
            return (data || []) as BlogPost[];
        } catch (err) {
            console.warn("Falling back to bundled blog posts:", err);
            return publishedOnly ? (fallbackBlogPosts as BlogPost[]) : [];
        }
    },

    async getBlogPostBySlug(slug: string) {
        try {
            const { data, error } = await supabase
                .from('blog_posts')
                .select('*')
                .eq('slug', slug)
                .single();
            if (error) throw error;
            return data as BlogPost;
        } catch (err) {
            const match = (fallbackBlogPosts as BlogPost[]).find((p) => p.slug === slug);
            if (match) {
                console.warn("Falling back to bundled blog post for slug:", slug);
                return match;
            }
            throw err;
        }
    },

    async addBlogPost(post: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>) {
        const { data, error } = await supabase
            .from('blog_posts')
            .insert({
                ...post,
                gallery_images: post.gallery_images || []
            })
            .select()
            .single();
        if (error) {
            console.error("Supabase Error (addBlogPost):", error);
            throw error;
        }
        return data as BlogPost;
    },

    async updateBlogPost(id: string, post: Partial<BlogPost>) {
        const { data, error } = await supabase
            .from('blog_posts')
            .update({
                ...post,
                gallery_images: post.gallery_images || []
            })
            .eq('id', id)
            .select()
            .single();
        if (error) {
            console.error("Supabase Error (updateBlogPost):", error);
            throw error;
        }
        return data as BlogPost;
    },

    async deleteBlogPost(id: string) {
        const { error } = await supabase.from('blog_posts').delete().eq('id', id);
        if (error) throw error;
    },

    // --- SHARED ---
    async uploadImage(file: File, bucket: string = 'app-content') {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from(bucket)
            .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
        return data.publicUrl;
    }
};
