import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useState, useEffect } from "react";
import { contentService, BlogPost } from "@/services/contentService";
import { BlogCard } from "@/components/blog/BlogCard";
import gullyChildrenGroup from "@/assets/gully-classes-children-group.jpg";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Blog() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState<string>("All");

    const categories = ["All", "Zakat", "Ramadan", "Education", "Community Stories", "General", "Animal Welfare", "Environment", "Women Empowerment", "Celebrations"];

    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await contentService.getBlogPosts(true);
                setPosts(data);
            } catch (error) {
                console.error("Error fetching blog posts:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    const filteredPosts = category === "All"
        ? posts
        : posts.filter(post => post.category === category);

    // Pagination logic
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

    return (
        <Layout>
            <Helmet>
                <title>Our Blog | Gully Classes Foundation</title>
                <meta name="description" content="Read insights, stories, and updates from the ground at Gully Classes Foundation. Learn about our initiatives in education, community development, and more." />
                <meta name="keywords" content="NGO Blog, Gully Classes Foundation Updates, Mumbai NGO Stories, Education Charity News" />
                <link rel="canonical" href="https://www.gcfindia.in/blog" />
                <meta property="og:title" content="Our Blog | Gully Classes Foundation" />
                <meta property="og:description" content="Read insights, stories, and updates from the ground at Gully Classes Foundation. Learn about our initiatives in education, community development, and more." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.gcfindia.in/blog" />
                <meta property="og:image" content="https://www.gcfindia.in/og-image.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Our Blog | Gully Classes Foundation" />
                <meta name="twitter:description" content="Read insights, stories, and updates from the ground at Gully Classes Foundation. Learn about our initiatives in education, community development, and more." />
                <meta name="twitter:image" content="https://www.gcfindia.in/og-image.png" />
                <script type="application/ld+json">
                    {`
                        {
                            "@context": "https://schema.org",
                            "@type": "Blog",
                            "name": "Our Blog | Gully Classes Foundation",
                            "description": "Insights, stories, and updates from the ground at Gully Classes Foundation.",
                            "url": "https://www.gcfindia.in/blog",
                            "publisher": {
                                "@type": "Organization",
                                "name": "Gully Classes Foundation",
                                "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://www.gcfindia.in/logo.png"
                                }
                            }
                        }
                    `}
                </script>
            
                <meta property="og:site_name" content="Gully Classes Foundation" />
            </Helmet>
            {/* Hero Section — full bleed image */}
            <section className="relative w-full overflow-hidden" style={{ minHeight: "480px" }}>
                {/* Full background image */}
                <img
                    src={gullyChildrenGroup}
                    alt="Gully Classes Foundation children"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                {/* Gradient overlay */}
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
                        Voices of Change
                    </span>
                    <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-4 max-w-lg">
                        Our Blog
                    </h1>
                    <p className="text-lg md:text-xl text-white/85 max-w-md leading-relaxed">
                        Insights, stories, and updates from the ground at Gully Classes Foundation.
                    </p>
                </motion.div>
            </section>

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12">
                        {categories.map((cat) => (
                            <Button
                                key={cat}
                                variant={category === cat ? "default" : "outline"}
                                onClick={() => {
                                    setCategory(cat);
                                    setCurrentPage(1);
                                }}
                                className={`rounded-full px-6 ${category === cat ? 'bg-primary text-white' : 'hover:bg-primary/5 border-primary/20'}`}
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>

                    {loading ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="space-y-4">
                                    <Skeleton className="h-56 w-full rounded-2xl" />
                                    <Skeleton className="h-6 w-3/4" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                            ))}
                        </div>
                    ) : currentPosts.length > 0 ? (
                        <>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {currentPosts.map((post, index) => (
                                    <BlogCard key={post.id} post={post} index={index} />
                                ))}
                            </div>

                            {/* Pagination UI */}
                            {totalPages > 1 && (
                                <div className="flex justify-center items-center gap-4 mt-16">
                                    <Button
                                        variant="outline"
                                        disabled={currentPage === 1}
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        className="rounded-xl"
                                    >
                                        Previous
                                    </Button>
                                    <span className="text-sm font-medium text-slate-500">
                                        Page {currentPage} of {totalPages}
                                    </span>
                                    <Button
                                        variant="outline"
                                        disabled={currentPage === totalPages}
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        className="rounded-xl"
                                    >
                                        Next
                                    </Button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <h3 className="text-2xl font-bold text-muted-foreground">No posts found in this category.</h3>
                            <Button
                                variant="link"
                                onClick={() => setCategory("All")}
                                className="text-primary mt-4"
                            >
                                View all posts
                            </Button>
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
}
