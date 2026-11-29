import { BlogPost } from '@/types/blog';
import { BlogCard } from './BlogCard';
import { MotionReveal, MotionStaggerContainer, MotionStaggerItem } from '@/components/common/MotionReveal';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function RelatedBlogsSection({
    relatedBlogs,
    categoryTitle,
}: {
    relatedBlogs: BlogPost[];
    categoryTitle?: string;
}) {
    if (!relatedBlogs || relatedBlogs.length === 0) return null;

    return (
        <section className="mt-16 sm:mt-24 pt-12 border-t border-slate-200">
            <MotionReveal direction="up" duration={0.6}>
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest mb-1">
                            <BookOpen size={16} />
                            <span>Continue Exploring</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-navy">
                            {categoryTitle ? `Related Articles in ${categoryTitle}` : 'Related Engineering Analyses'}
                        </h3>
                    </div>
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-gold transition-colors"
                    >
                        <span>View All Articles</span>
                        <ArrowRight size={14} />
                    </Link>
                </div>
            </MotionReveal>

            <MotionStaggerContainer
                staggerDelay={0.08}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
                {relatedBlogs.map(blog => (
                    <MotionStaggerItem key={blog.slug}>
                        <BlogCard blog={blog} />
                    </MotionStaggerItem>
                ))}
            </MotionStaggerContainer>
        </section>
    );
}
