
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { contentService, BlogPost } from "@/services/contentService";
import { Button } from "@/components/ui/button";
import {
    ArrowLeft,
    Save,
    Image as ImageIcon,
    Link as LinkIcon,
    Bold,
    Italic,
    List,
    Heading1,
    Heading2,
    Eye,
    Globe,
    User,
    Calendar as CalendarIcon,
    Trash2,
    Plus,
    Tag,
    Quote,
    Type,
    Smile
} from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogEditor() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [activeTab, setActiveTab] = useState<'content' | 'seo' | 'gallery'>('content');
    const contentRef = useRef<HTMLTextAreaElement>(null);

    const [formData, setFormData] = useState<Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>>({
        title: "",
        slug: "",
        content: "",
        excerpt: "",
        category: "Education",
        featured_image: "",
        status: "draft",
        meta_title: "",
        meta_description: "",
        meta_keywords: "",
        author_name: "",
        event_date: new Date().toISOString().split('T')[0],
        publish_date: new Date().toISOString().split('T')[0],
        gallery_images: []
    });

    useEffect(() => {
        if (id) {
            fetchPost();
        }
    }, [id]);

    const fetchPost = async () => {
        try {
            const data = await contentService.getBlogPosts(false);
            const post = data.find(p => p.id === id);
            if (post) {
                const { id: _, created_at, updated_at, ...rest } = post;
                setFormData({
                    ...rest,
                    gallery_images: Array.isArray(rest.gallery_images) ? rest.gallery_images : []
                });
            }
        } catch (error) {
            console.error("Error fetching post:", error);
            toast.error("Failed to load post");
        }
    };

    const handleTitleChange = (title: string) => {
        const slug = title
            .toLowerCase()
            .replace(/[^\w ]+/g, "")
            .replace(/ +/g, "-");
        setFormData({ ...formData, title, slug });
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isGallery = false) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        try {
            setLoading(true);
            if (isGallery) {
                const newUrls: string[] = [];
                for (let i = 0; i < files.length; i++) {
                    const url = await contentService.uploadImage(files[i], 'app-content');
                    newUrls.push(url);
                }
                setFormData({
                    ...formData,
                    gallery_images: [...(formData.gallery_images || []), ...newUrls]
                });
                toast.success(`${files.length} images uploaded to gallery`);
            } else {
                const url = await contentService.uploadImage(files[0], 'app-content');
                setFormData({ ...formData, featured_image: url });
                toast.success("Featured image uploaded successfully");
            }
        } catch (error) {
            console.error("Upload error:", error);
            toast.error("Failed to upload image");
        } finally {
            setLoading(false);
        }
    };

    const removeGalleryImage = (index: number) => {
        const updated = [...(formData.gallery_images || [])];
        updated.splice(index, 1);
        setFormData({ ...formData, gallery_images: updated });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || !formData.content) {
            toast.error("Title and Content are required");
            return;
        }

        try {
            setLoading(true);
            if (id) {
                await contentService.updateBlogPost(id, formData);
                toast.success("Blog post updated successfully");
            } else {
                await contentService.addBlogPost(formData);
                toast.success("Blog post created successfully");
            }
            navigate("/admin/blog");
        } catch (error) {
            console.error("Save error:", error);
            toast.error("Failed to save blog post");
        } finally {
            setLoading(false);
        }
    };

    const insertTag = (tag: string, closingTag?: string) => {
        if (!contentRef.current) return;
        const start = contentRef.current.selectionStart;
        const end = contentRef.current.selectionEnd;
        const text = contentRef.current.value;
        const selected = text.substring(start, end);
        const before = text.substring(0, start);
        const after = text.substring(end);

        const newContent = before + tag + selected + (closingTag || tag.replace("<", "</")) + after;
        setFormData({ ...formData, content: newContent });

        setTimeout(() => {
            if (contentRef.current) {
                contentRef.current.focus();
                contentRef.current.setSelectionRange(start + tag.length, end + tag.length);
            }
        }, 0);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 pb-32">
            {/* Header Sticky Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-20 z-40 bg-gray-50/80 backdrop-blur-md py-4 transition-all">
                <div className="flex items-center gap-4">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate("/admin/blog")}
                        className="rounded-full h-10 w-10 hover:bg-white shadow-sm"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 group flex items-center gap-2">
                            {id ? "Edit Post" : "New Blog Post"}
                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-widest ${formData.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {formData.status}
                            </span>
                        </h1>
                        <p className="text-slate-500 text-sm italic">{formData.title || "Untiled Draft"}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        className={`gap-2 rounded-xl transition-all ${previewMode ? 'bg-primary text-white hover:bg-primary/90' : ''}`}
                        onClick={() => setPreviewMode(!previewMode)}
                    >
                        <Eye className="w-4 h-4" />
                        {previewMode ? "Exit Preview" : "Live Preview"}
                    </Button>
                    <Button
                        type="submit"
                        className="gap-2 bg-primary hover:bg-primary-dark rounded-xl px-10 shadow-lg shadow-primary/20"
                        disabled={loading}
                    >
                        <Save className="w-4 h-4" />
                        {loading ? "Processing..." : "Save Blog Post"}
                    </Button>
                </div>
            </div>

            {/* Quick Navigation Tabs */}
            <div className="flex items-center gap-6 border-b border-slate-200">
                <button
                    type="button"
                    onClick={() => setActiveTab('content')}
                    className={`pb-4 px-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'content' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                >
                    <div className="flex items-center gap-2 italic">
                        <Type className="w-4 h-4" /> Content & Info
                    </div>
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('gallery')}
                    className={`pb-4 px-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'gallery' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                >
                    <div className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" /> Event Gallery
                    </div>
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('seo')}
                    className={`pb-4 px-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'seo' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                >
                    <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4" /> SEO Settings
                    </div>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-8">
                    {activeTab === 'content' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
                                {/* Title Input */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Write a Heading</label>
                                    <input
                                        type="text"
                                        placeholder="Enter Blog Title..."
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-2xl font-bold font-display focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-slate-300"
                                        value={formData.title}
                                        onChange={(e) => handleTitleChange(e.target.value)}
                                    />
                                </div>

                                {/* Author & Dates */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 flex items-center gap-2">
                                            <User className="w-3 h-3" /> Author Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Who wrote this?"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                            value={formData.author_name}
                                            onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 flex items-center gap-2">
                                            <CalendarIcon className="w-3 h-3" /> Event Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none"
                                            value={formData.event_date}
                                            onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 flex items-center gap-2">
                                            <CalendarIcon className="w-3 h-3" /> Publish Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none"
                                            value={formData.publish_date}
                                            onChange={(e) => setFormData({ ...formData, publish_date: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* Rich Text simulated Editor */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between px-1">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Post Body Content</label>
                                        {!previewMode && (
                                            <div className="flex flex-wrap items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100 shadow-sm">
                                                <button type="button" onClick={() => insertTag("<h2>", "</h2>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Heading 2"><Heading1 className="w-4 h-4" /></button>
                                                <button type="button" onClick={() => insertTag("<h3>", "</h3>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Heading 3"><Heading2 className="w-4 h-4" /></button>
                                                <div className="w-[1px] h-4 bg-slate-200 mx-1" />
                                                <button type="button" onClick={() => insertTag("<strong>", "</strong>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Bold"><Bold className="w-4 h-4" /></button>
                                                <button type="button" onClick={() => insertTag("<em>", "</em>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Italic"><Italic className="w-4 h-4" /></button>
                                                <button type="button" onClick={() => insertTag("<blockquote>", "</blockquote>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Quote"><Quote className="w-4 h-4" /></button>
                                                <div className="w-[1px] h-4 bg-slate-200 mx-1" />
                                                <button type="button" onClick={() => insertTag("<ul>\n  <li>", "</li>\n</ul>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Unordered List"><List className="w-4 h-4" /></button>
                                                <button type="button" onClick={() => insertTag("<p>")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Paragraph"><Type className="w-4 h-4" /></button>
                                                <button type="button" onClick={() => insertTag("✨")} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600" title="Emoji"><Smile className="w-4 h-4" /></button>
                                            </div>
                                        )}
                                    </div>

                                    {previewMode ? (
                                        <div className="min-h-[500px] p-8 border rounded-3xl bg-slate-50 overflow-auto prose prose-emerald max-w-none shadow-inner border-slate-200">
                                            <div dangerouslySetInnerHTML={{ __html: formData.content || "<p class='text-slate-300 italic'>No content yet. Share your story...</p>" }} />
                                        </div>
                                    ) : (
                                        <div className="relative group">
                                            <textarea
                                                ref={contentRef}
                                                placeholder="Begin writing your story. You can use standard HTML tags for advanced styling..."
                                                className="w-full h-[550px] px-8 py-6 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-mono text-sm leading-relaxed shadow-inner border-slate-200"
                                                value={formData.content}
                                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                            />
                                            <div className="absolute bottom-4 right-6 text-[10px] text-slate-300 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                                                {formData.content.length} characters
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Excerpt */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Short Excerpt (Card Summary)</label>
                                    <textarea
                                        placeholder="A brief summary for the blog card to hook readers..."
                                        className="w-full h-24 px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm border-slate-200"
                                        value={formData.excerpt}
                                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'gallery' && (
                        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                            <ImageIcon className="w-5 h-5 text-primary" /> Event Gallery
                                        </h3>
                                        <p className="text-slate-500 text-sm">Upload 3-4 photos from the event to show in a grid.</p>
                                    </div>
                                    <label className="cursor-pointer bg-primary/10 text-primary px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-primary/20 transition-all flex items-center gap-2">
                                        <Plus className="w-4 h-4" /> Add Photos
                                        <input type="file" multiple className="hidden" onChange={(e) => handleImageUpload(e, true)} accept="image/*" />
                                    </label>
                                </div>

                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                                    <AnimatePresence>
                                        {(formData.gallery_images || []).map((img, idx) => (
                                            <motion.div
                                                key={img + idx}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="group relative aspect-square rounded-2xl overflow-hidden shadow-md"
                                            >
                                                <img src={img} className="w-full h-full object-cover" alt="" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => removeGalleryImage(idx)}
                                                        className="w-10 h-10 rounded-full bg-white text-rose-500 flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>

                                    {/* Empty state slots */}
                                    {Array.from({ length: Math.max(0, 3 - (formData.gallery_images?.length || 0)) }).map((_, i) => (
                                        <div key={i} className="aspect-square rounded-2xl border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-slate-300">
                                            <ImageIcon className="w-8 h-8 opacity-20" />
                                            <span className="text-[10px] mt-2 italic">Image slot {i + 1}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'seo' && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
                                <div className="flex items-center gap-3 border-b border-slate-50 pb-6">
                                    <div className="p-3 bg-emerald-50 rounded-2xl">
                                        <Globe className="w-6 h-6 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-lg">Search Engine Optimization</h3>
                                        <p className="text-slate-500 text-sm">Control how Google and Social Media see this story.</p>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Meta Title Tag</label>
                                        <input
                                            type="text"
                                            placeholder="Gully Classes | Title of the Post"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
                                            value={formData.meta_title}
                                            onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Meta Description</label>
                                        <textarea
                                            placeholder="Write a clear summary for search engines (Max 160 chars)..."
                                            className="w-full h-24 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
                                            value={formData.meta_description}
                                            onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Meta Keywords</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. NGO, Mumbai, Zakat, Education, Gully Classes"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200"
                                            value={formData.meta_keywords}
                                            onChange={(e) => setFormData({ ...formData, meta_keywords: e.target.value })}
                                        />
                                    </div>

                                    {/* Preview Mockup */}
                                    <div className="mt-8 p-6 bg-slate-50 rounded-2xl space-y-2 shadow-inner border border-slate-100">
                                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-bold">
                                            <Globe className="w-3 h-3" /> GOOGLE SEARCH PREVIEW
                                        </div>
                                        <div className="text-[#1a0dab] text-xl font-medium hover:underline cursor-pointer truncate">
                                            {formData.meta_title || formData.title || "Untiled Blog Post"}
                                        </div>
                                        <div className="text-[#006621] text-sm truncate">
                                            https://gcfindia.in/blog/{formData.slug || "post-url"}
                                        </div>
                                        <div className="text-[#545454] text-sm line-clamp-2">
                                            {formData.meta_description || formData.excerpt || "Manage your SEO tags to see how this post appears in search results."}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Sidebar Controls */}
                <div className="space-y-6">
                    {/* Publishing Status */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6 relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-1 y-full ${formData.status === 'published' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        <h3 className="font-bold text-slate-900 flex items-center gap-2 px-1">
                            <Tag className="w-4 h-4 text-primary" /> Publishing Control
                        </h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Privacy Level</label>
                                <select
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'draft' | 'published' })}
                                >
                                    <option value="draft">📁 Save as Draft</option>
                                    <option value="published">🚀 Publish & Go Live</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Topic Category</label>
                                <select
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="Education">Education</option>
                                    <option value="Zakat">Zakat</option>
                                    <option value="Ramadan">Ramadan</option>
                                    <option value="Community Stories">Community Stories</option>
                                    <option value="General">General</option>
                                    <option value="Animal Welfare">Animal Welfare</option>
                                    <option value="Environment">Environment</option>
                                    <option value="Women Empowerment">Women Empowerment</option>
                                    <option value="Celebrations">Celebrations</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                        <h3 className="font-bold text-slate-900 border-b border-slate-50 pb-4 px-1">Post Banner (Main)</h3>
                        <div className="space-y-4">
                            {formData.featured_image ? (
                                <div className="relative group rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
                                    <img src={formData.featured_image} className="w-full h-full object-cover" alt="Banner" />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4">
                                        <label className="cursor-pointer bg-white text-slate-900 px-4 py-2 rounded-xl font-bold text-xs hover:scale-105 transition-transform">
                                            Replace Image
                                            <input type="file" className="hidden" onChange={(e) => handleImageUpload(e)} accept="image/*" />
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, featured_image: "" })}
                                            className="text-white text-[10px] font-bold underline decoration-rose-500 hover:text-rose-500 transition-colors"
                                        >
                                            Remove Banner
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <label className="flex flex-col items-center justify-center aspect-[4/3] border-2 border-dashed border-slate-100 rounded-3xl hover:bg-slate-50/50 hover:border-primary/20 transition-all cursor-pointer text-slate-400 group">
                                    <div className="p-4 bg-slate-50 rounded-2xl mb-2 group-hover:scale-110 transition-transform">
                                        <ImageIcon className="w-8 h-8 opacity-40 text-primary" />
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-widest text-slate-300">Upload Banner</span>
                                    <input type="file" className="hidden" onChange={(e) => handleImageUpload(e)} accept="image/*" />
                                </label>
                            )}
                            <div className="relative group">
                                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-300" />
                                <input
                                    type="text"
                                    placeholder="Paste Image URL instead..."
                                    className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] focus:outline-none italic"
                                    value={formData.featured_image}
                                    onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* URL Handle */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <LinkIcon className="w-4 h-4 text-primary" /> Permalink
                        </h3>
                        <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 group">
                            <span className="text-[10px] font-bold text-slate-400">/blog/</span>
                            <input
                                type="text"
                                className="w-full bg-transparent text-xs font-bold text-slate-600 focus:outline-none"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                            />
                        </div>
                        <p className="text-[10px] text-slate-400 px-1 italic">Careful: changing results in broken old links.</p>
                    </div>
                </div>
            </div>
        </form>
    );
}
