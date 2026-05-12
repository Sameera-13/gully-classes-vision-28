
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { useState, useEffect } from "react";
import { contentService, BlogPost } from "@/services/contentService";
import { motion } from "framer-motion";
import { Calendar, User, ArrowLeft, Share2, Tag, Clock } from "lucide-react";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";
import aboutTeam from "@/assets/core-team-new.jpg";

export default function BlogPostDetail() {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            if (!slug) return;
            try {
                const data = await contentService.getBlogPostBySlug(slug);
                setPost(data);
            } catch (error) {
                console.error("Error fetching blog post:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    if (loading) {
        return (
            <Layout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            </Layout>
        );
    }

    if (!post) {
        return (
            <Layout>
                <div className="min-h-screen flex flex-col items-center justify-center">
                    <h2 className="text-3xl font-bold mb-4">Post not found</h2>
                    <Link to="/blog" className="text-primary hover:underline">Return to Blog</Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <Helmet>
                <title>{post.meta_title || post.title} | Gully Classes Foundation</title>
                <meta name="description" content={post.meta_description || post.excerpt} />
                <meta name="keywords" content={post.meta_keywords || ""} />

                {/* OpenGraph Tags */}
                <meta property="og:title" content={post.meta_title || post.title} />
                <meta property="og:description" content={post.meta_description || post.excerpt} />
                <meta property="og:image" content={post.featured_image} />
                <meta property="og:url" content={window.location.href} />
                <meta property="og:type" content="article" />
                <meta property="og:site_name" content="Gully Classes Foundation" />

                {/* Twitter / X Tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={post.meta_title || post.title} />
                <meta name="twitter:description" content={post.meta_description || post.excerpt} />
                <meta name="twitter:image" content={post.featured_image} />
            </Helmet>

            {/* Post Hero */}
            <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={post.featured_image || aboutTeam}
                        className="w-full h-full object-cover"
                        alt={post.title}
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
                </div>

                <div className="container relative z-10 px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-white text-xs font-bold uppercase tracking-widest mb-6">
                            <Tag className="w-3 h-3" />
                            {post.category}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight font-display">
                            {post.title}
                        </h1>
                        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-200">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-primary" />
                                <span className="font-medium">By {post.author_name || "Team GCF"}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary" />
                                <span>Published: {format(new Date(post.publish_date || post.created_at!), 'MMMM dd, yyyy')}</span>
                            </div>
                            {post.event_date && (
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span>Event Date: {format(new Date(post.event_date), 'MMMM dd, yyyy')}</span>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            <article className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-bold mb-12 transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Back to Blog
                        </Link>

                        {/* Blog Content */}
                        <div
                            className="prose prose-lg lg:prose-xl max-w-none prose-emerald prose-headings:font-display prose-headings:font-bold prose-p:text-slate-700 prose-img:rounded-3xl prose-a:text-primary prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-2xl"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Gallery Section */}
                        {post.gallery_images && post.gallery_images.length > 0 && (
                            <div className="mt-16 space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-1 bg-primary rounded-full" />
                                    <h3 className="text-2xl font-bold font-display text-slate-900">
                                        Event Gallery
                                    </h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {post.gallery_images.map((img, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"
                                        >
                                            <img
                                                src={img}
                                                alt={`Gallery ${idx + 1}`}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Footer / Social Share */}
                        <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                    {(post.author_name || "GCF").charAt(0)}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Written By</p>
                                    <p className="font-bold text-slate-900">{post.author_name || "Gully Classes Team"}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-sm font-bold text-slate-500">Share this story:</span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(post.title + " " + window.location.href)}`)}
                                        className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-all"
                                    >
                                        <Share2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => window.print()}
                                        className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary/10 hover:text-primary transition-all"
                                    >
                                        <Share2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </Layout>
    );
}
