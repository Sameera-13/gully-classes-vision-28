
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ChevronRight, Hash } from "lucide-react";
import { format } from "date-fns";
import { BlogPost } from "@/services/contentService";

interface BlogCardProps {
    post: BlogPost;
    index: number;
}

export const BlogCard = ({ post, index }: BlogCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100"
        >
            {/* Featured Image */}
            <Link to={`/blog/${post.slug}`} className="relative h-56 overflow-hidden">
                <img
                    src={post.featured_image || "https://images.unsplash.com/photo-1497633762265-9d179a990aa6"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-lg">
                        {post.category}
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow bg-white">
                <div className="flex items-center gap-4 text-muted-foreground text-xs mb-4">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary/60" />
                        {post.publish_date ? format(new Date(post.publish_date), 'MMM dd, yyyy') : format(new Date(post.created_at!), 'MMM dd, yyyy')}
                    </div>
                </div>

                <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-xl font-bold font-display text-foreground mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2 min-h-[56px]">
                        {post.title}
                    </h3>
                </Link>

                <p className="text-sm text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                    {post.excerpt || "Reading more about this initiative and how we are making a difference in the community..."}
                </p>

                <Link
                    to={`/blog/${post.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 text-primary font-bold text-sm group/link hover:gap-2 transition-all"
                >
                    Read More
                    <ChevronRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" />
                </Link>
            </div>
        </motion.div>
    );
};
