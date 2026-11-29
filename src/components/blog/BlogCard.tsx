import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar, User } from 'lucide-react';
import { BlogPost } from '@/types/blog';

export function BlogCard({ blog }: { blog: BlogPost }) {
    return (
        <article className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-gold hover:shadow-2xl hover:shadow-navy/10">
            <div>
                {/* Cover Image with Specular Shine and Category Badge */}
                <div className="shine-overlay relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106 group-hover:brightness-105"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent pointer-events-none" />

                    {/* Category Tag */}
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                        <span className="rounded bg-navy/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-sm border border-gold/40 shadow-sm">
                            {blog.category}
                        </span>
                    </div>

                    {/* Metadata Pill */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-medium text-white/90">
                        <span className="flex items-center gap-1.5 drop-shadow-sm">
                            <Calendar size={13} className="text-gold" />
                            <span>{blog.publishedAt}</span>
                        </span>
                        <span className="flex items-center gap-1.5 rounded bg-black/40 px-2 py-0.5 backdrop-blur-sm border border-white/10">
                            <Clock size={12} className="text-gold" />
                            <span>{blog.readTime}</span>
                        </span>
                    </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-navy transition-colors duration-200 group-hover:text-blue line-clamp-2">
                        <Link to={`/blog/${blog.slug}`} className="hover:underline">
                            {blog.title}
                        </Link>
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">
                        {blog.excerpt}
                    </p>

                    {/* Tags List */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {blog.tags.slice(0, 3).map(tag => (
                            <span
                                key={tag}
                                className="rounded bg-paper px-2 py-0.5 text-[10px] font-semibold text-slate-600 border border-slate-200/80"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer with Author and Action Link */}
            <div className="border-t border-slate-100 p-6 pt-4">
                <div className="flex items-center justify-between">
                    {/* Author Mini */}
                    <div className="flex items-center gap-2.5">
                        {blog.author.avatar ? (
                            <img
                                src={blog.author.avatar}
                                alt={blog.author.name}
                                className="h-7 w-7 rounded-full object-cover border border-slate-200"
                            />
                        ) : (
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                                <User size={14} />
                            </div>
                        )}
                        <span className="text-xs font-semibold text-slate-700 truncate max-w-[130px]">
                            {blog.author.name}
                        </span>
                    </div>

                    {/* Read More Link */}
                    <Link
                        to={`/blog/${blog.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors duration-200 group-hover:text-gold"
                    >
                        <span>Read Article</span>
                        <ArrowRight
                            size={14}
                            className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
}
