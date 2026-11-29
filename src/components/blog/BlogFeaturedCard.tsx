import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar, Sparkles } from 'lucide-react';
import { BlogPost } from '@/types/blog';

export function BlogFeaturedCard({ blog }: { blog: BlogPost }) {
    return (
        <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold hover:shadow-2xl hover:shadow-navy/15">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] items-stretch">
                {/* Image Section with Specular Shine */}
                <div className="shine-overlay relative min-h-[300px] sm:min-h-[380px] overflow-hidden bg-slate-900">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106 group-hover:brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent pointer-events-none" />

                    {/* Featured Badge */}
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow-md">
                            <Sparkles size={14} />
                            <span>Featured Engineering Insight</span>
                        </span>
                    </div>

                    {/* Category */}
                    <div className="absolute bottom-4 left-4">
                        <span className="rounded bg-navy/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm border border-white/20 shadow-sm">
                            {blog.category}
                        </span>
                    </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                    <div>
                        {/* Metadata row */}
                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 mb-3">
                            <span className="flex items-center gap-1.5 text-navy font-bold">
                                <Calendar size={14} className="text-gold" />
                                <span>{blog.publishedAt}</span>
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1.5 text-slate-600">
                                <Clock size={14} className="text-gold" />
                                <span>{blog.readTime}</span>
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold uppercase tracking-tight text-navy leading-[1.12] transition-colors duration-200 group-hover:text-blue">
                            <Link to={`/blog/${blog.slug}`} className="hover:underline">
                                {blog.title}
                            </Link>
                        </h2>

                        {/* Tagline / Subtitle */}
                        <p className="mt-3 text-sm sm:text-base font-medium text-blue leading-snug">
                            {blog.tagline}
                        </p>

                        {/* Excerpt */}
                        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">
                            {blog.excerpt}
                        </p>

                        {/* Tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                            {blog.tags.map(tag => (
                                <span
                                    key={tag}
                                    className="rounded bg-paper px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-200"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Author & CTA Row */}
                    <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <img
                                src={blog.author.avatar}
                                alt={blog.author.name}
                                className="h-10 w-10 rounded-full object-cover border-2 border-gold/40 shadow-sm"
                            />
                            <div>
                                <div className="text-xs sm:text-sm font-bold text-navy">
                                    {blog.author.name}
                                </div>
                                <div className="text-[11px] text-slate-500 font-medium line-clamp-1">
                                    {blog.author.role}
                                </div>
                            </div>
                        </div>

                        <Link
                            to={`/blog/${blog.slug}`}
                            className="btn-shimmer group inline-flex items-center justify-center gap-2 rounded border border-gold bg-navy px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-blue hover:shadow-lg self-start sm:self-auto shrink-0"
                        >
                            <span>Read Full Article</span>
                            <ArrowRight
                                size={14}
                                className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}
