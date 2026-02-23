
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { useState, useEffect } from "react";
import { contentService, BlogPost } from "@/services/contentService";
import { BlogCard } from "@/components/blog/BlogCard";
import aboutTeam from "@/assets/about-team.jpg";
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
            <PageHero
                title="Our Blog"
                subtitle="Voices of Change"
                description="Insights, stories, and updates from the ground at Gully Classes Foundation."
                backgroundImage={aboutTeam}
            />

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
