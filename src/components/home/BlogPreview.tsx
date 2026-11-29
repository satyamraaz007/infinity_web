import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { getAllBlogs } from '@/data/blogs';
import { BlogCard } from '@/components/blog/BlogCard';
import { MotionReveal, MotionStaggerContainer, MotionStaggerItem } from '@/components/common/MotionReveal';

export function BlogPreview() {
    const latestBlogs = getAllBlogs().slice(0, 3);

    return (
        <section className="bg-[#f8f9fb] py-20 border-t border-slate-200 overflow-hidden">
            <Container>
                <MotionReveal direction="up" duration={0.6}>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest mb-1">
                                <BookOpen size={16} />
                                <span>Knowledge &amp; Standards</span>
                            </div>
                            <SectionHeading
                                title="Latest Engineering Insights"
                            />
                        </div>
                        <Link
                            to="/blog"
                            className="btn-shimmer group inline-flex items-center gap-2 rounded border border-gold bg-navy px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-blue hover:shadow-lg hover:-translate-y-0.5 self-start sm:self-auto shrink-0"
                        >
                            <span>Explore All Articles</span>
                            <ArrowRight
                                size={14}
                                className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                            />
                        </Link>
                    </div>
                </MotionReveal>

                <MotionStaggerContainer
                    staggerDelay={0.08}
                    className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {latestBlogs.map(blog => (
                        <MotionStaggerItem key={blog.slug}>
                            <BlogCard blog={blog} />
                        </MotionStaggerItem>
                    ))}
                </MotionStaggerContainer>
            </Container>
        </section>
    );
}
