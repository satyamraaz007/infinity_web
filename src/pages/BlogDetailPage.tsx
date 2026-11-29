import { useParams, Link, Navigate } from 'react-router-dom';
import { getBlogBySlug, getRelatedBlogs } from '@/data/blogs';
import { Container } from '@/components/common/Container';
import { BlogTableOfContents } from '@/components/blog/BlogTableOfContents';
import { RelatedBlogsSection } from '@/components/blog/RelatedBlogsSection';
import {
    ChevronRight,
    Calendar,
    Clock,
    Share2,
    Check,
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    AlertTriangle,
    Info,
    Phone,
    ShieldCheck
} from 'lucide-react';
import { company } from '@/data/company';
import { useState } from 'react';

export function BlogDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    const [copied, setCopied] = useState(false);

    const blog = slug ? getBlogBySlug(slug) : undefined;

    if (!blog) {
        return <Navigate to="/blog" replace />;
    }

    const relatedBlogs = getRelatedBlogs(blog.slug, 3);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: blog.title,
                text: blog.tagline,
                url: window.location.href,
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="bg-[#f5f6f8]">
            {/* Top Breadcrumb Navigation Bar */}
            <div className="border-b border-slate-200 bg-white py-3.5">
                <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-muted">
                        <Link to="/" className="hover:text-navy transition-colors font-medium">Home</Link>
                        <ChevronRight size={13} className="text-slate-400" />
                        <Link to="/blog" className="hover:text-navy transition-colors font-medium">Blog &amp; Insights</Link>
                        <ChevronRight size={13} className="text-slate-400" />
                        <span className="text-slate-500 font-medium">{blog.category}</span>
                        <ChevronRight size={13} className="text-slate-400" />
                        <span className="font-bold text-navy truncate max-w-[180px] sm:max-w-xs">
                            {blog.title}
                        </span>
                    </nav>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleShare}
                            className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-paper px-3 py-1.5 text-xs font-semibold text-navy hover:border-gold hover:text-gold transition-colors"
                            aria-label="Share article"
                        >
                            {copied ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                            <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
                        </button>
                    </div>
                </Container>
            </div>

            {/* Article Header & Main Showcase */}
            <header className="bg-white border-b border-slate-200 py-10 sm:py-16">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        {/* Category & Tags */}
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span className="rounded bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold shadow-sm">
                                {blog.category}
                            </span>
                            {blog.featured && (
                                <span className="rounded bg-gold/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy border border-gold/40">
                                    Featured Analysis
                                </span>
                            )}
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold uppercase tracking-tight text-navy leading-[1.08]">
                            {blog.title}
                        </h1>

                        {/* Subtitle / Tagline */}
                        <p className="mt-4 text-base sm:text-lg lg:text-xl font-medium text-blue leading-relaxed">
                            {blog.tagline}
                        </p>

                        {/* Author Metadata Bar */}
                        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                                <img
                                    src={blog.author.avatar}
                                    alt={blog.author.name}
                                    className="h-12 w-12 rounded-full object-cover border-2 border-gold/40 shadow-sm"
                                />
                                <div>
                                    <div className="text-sm font-bold text-navy">
                                        {blog.author.name}
                                    </div>
                                    <div className="text-xs text-slate-500 font-medium">
                                        {blog.author.role}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-5 text-xs text-slate-600">
                                <span className="flex items-center gap-1.5">
                                    <Calendar size={14} className="text-gold" />
                                    <span>{blog.publishedAt}</span>
                                </span>
                                <span>•</span>
                                <span className="flex items-center gap-1.5">
                                    <Clock size={14} className="text-gold" />
                                    <span>{blog.readTime}</span>
                                </span>
                            </div>
                        </div>

                        {/* Cover Image */}
                        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl shine-overlay">
                            <img
                                src={blog.coverImage}
                                alt={blog.title}
                                className="h-full w-full object-cover max-h-[500px]"
                            />
                        </div>
                    </div>
                </Container>
            </header>

            {/* Article Content Layout: Sticky TOC + Main Narrative */}
            <div className="py-12 sm:py-16">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 xl:gap-16 items-start">
                        {/* Left Column: Table of Contents (Sticky on Desktop) */}
                        <aside className="order-2 lg:order-1">
                            <BlogTableOfContents items={blog.tableOfContents} />
                        </aside>

                        {/* Right Column: In-Depth Narrative Sections */}
                        <main className="order-1 lg:order-2 space-y-12 sm:space-y-16">
                            {blog.sections.map((section, idx) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="rounded-2xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-sm scroll-mt-28"
                                >
                                    {/* Section Heading */}
                                    <div className="mb-6 pb-4 border-b border-slate-100">
                                        <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-1">
                                            Part 0{idx + 1}
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-navy">
                                            {section.heading}
                                        </h2>
                                        {section.subheading && (
                                            <p className="mt-1.5 text-sm font-semibold text-blue">
                                                {section.subheading}
                                            </p>
                                        )}
                                    </div>

                                    {/* Paragraphs */}
                                    {section.paragraphs && section.paragraphs.length > 0 && (
                                        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 font-normal">
                                            {section.paragraphs.map((para, pIdx) => (
                                                <p key={pIdx}>
                                                    {para}
                                                </p>
                                            ))}
                                        </div>
                                    )}

                                    {/* Section Image (if present) */}
                                    {section.image && (
                                        <div className="my-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-md">
                                            <div className="shine-overlay aspect-[16/10] overflow-hidden">
                                                <img
                                                    src={section.image.url}
                                                    alt={section.image.caption}
                                                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-104"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="p-4 bg-navy text-white text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                                                <span className="font-medium text-slate-200">
                                                    {section.image.caption}
                                                </span>
                                                {section.image.credit && (
                                                    <span className="text-[11px] text-gold shrink-0">
                                                        Source: {section.image.credit}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Callout Alert / Info Box (if present) */}
                                    {section.callout && (
                                        <div
                                            className={`my-8 rounded-xl border p-5 sm:p-6 ${
                                                section.callout.type === 'alert'
                                                    ? 'border-red/40 bg-red/5'
                                                    : section.callout.type === 'info'
                                                        ? 'border-blue/40 bg-blue/5'
                                                        : 'border-gold/50 bg-gold/5'
                                            }`}
                                        >
                                            <div className="flex items-center gap-2.5 font-bold text-xs uppercase tracking-wider mb-2">
                                                {section.callout.type === 'alert' && <AlertTriangle size={18} className="text-red" />}
                                                {section.callout.type === 'info' && <Info size={18} className="text-blue" />}
                                                {section.callout.type === 'standard' && <ShieldCheck size={18} className="text-gold" />}
                                                <span className="text-navy">{section.callout.title}</span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                                {section.callout.text}
                                            </p>
                                        </div>
                                    )}

                                    {/* Bullet Points Takeaways (if present) */}
                                    {section.bulletPoints && (
                                        <div className="my-6 rounded-xl bg-paper p-6 border border-slate-200">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-navy mb-3">
                                                Key Engineering Highlights
                                            </h4>
                                            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                                                {section.bulletPoints.map((bp, bIdx) => (
                                                    <li key={bIdx} className="flex items-start gap-2.5">
                                                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                                                        <span>{bp}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Specifications Table (if present) */}
                                    {section.specsTable && (
                                        <div className="my-8 overflow-hidden rounded-xl border border-slate-200">
                                            <div className="bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white">
                                                {section.specsTable.caption}
                                            </div>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left text-xs sm:text-sm">
                                                    <thead className="bg-[#fafbfc] border-b border-slate-200 text-navy font-bold">
                                                        <tr>
                                                            {section.specsTable.headers.map((h, hIdx) => (
                                                                <th key={hIdx} className="px-4 py-3">{h}</th>
                                                            ))}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-slate-100">
                                                        {section.specsTable.rows.map((row, rIdx) => (
                                                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                                                                {row.map((cell, cIdx) => (
                                                                    <td
                                                                        key={cIdx}
                                                                        className={`px-4 py-3 ${cIdx === 0 ? 'font-bold text-navy' : 'text-slate-700'}`}
                                                                    >
                                                                        {cell}
                                                                    </td>
                                                                ))}
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}

                                    {/* Nested Product & System Links */}
                                    {section.nestedLinks && section.nestedLinks.length > 0 && (
                                        <div className="mt-8 pt-6 border-t border-slate-100">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                                                Referenced Systems &amp; Technical Submittals:
                                            </h4>
                                            <div className="grid gap-3 sm:grid-cols-2">
                                                {section.nestedLinks.map((link, lIdx) => (
                                                    <Link
                                                        key={lIdx}
                                                        to={link.url}
                                                        className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-[#fafbfc] p-4 transition-all duration-300 hover:border-gold hover:bg-navy hover:text-white hover:-translate-y-0.5 hover:shadow-md"
                                                    >
                                                        <div>
                                                            <div className="flex items-center justify-between gap-2">
                                                                <span className="text-xs font-bold uppercase text-navy group-hover:text-white transition-colors">
                                                                    {link.text}
                                                                </span>
                                                                {link.badge && (
                                                                    <span className="shrink-0 rounded bg-gold/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold border border-gold/30">
                                                                        {link.badge}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            {link.description && (
                                                                <p className="mt-1.5 text-xs text-slate-500 group-hover:text-slate-300 transition-colors line-clamp-2">
                                                                    {link.description}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-gold group-hover:text-gold uppercase tracking-wider">
                                                            <span>Review Technical Specs</span>
                                                            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </section>
                            ))}

                            {/* Author Biography Card */}
                            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                                    <img
                                        src={blog.author.avatar}
                                        alt={blog.author.name}
                                        className="h-16 w-16 rounded-full object-cover border-2 border-gold/50 shadow-md shrink-0"
                                    />
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-widest text-gold mb-1">
                                            About The Author
                                        </div>
                                        <h3 className="text-lg font-bold text-navy">
                                            {blog.author.name}
                                        </h3>
                                        <p className="text-xs font-semibold text-blue">
                                            {blog.author.role}
                                        </p>
                                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                            {blog.author.bio}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Project Advisory Callout Card */}
                            <div
                                id="consultation-cta"
                                className="overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#0c2445] to-navy p-8 sm:p-10 text-white shadow-xl border border-gold/40"
                            >
                                <div className="max-w-2xl">
                                    <div className="inline-flex items-center gap-2 rounded bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold border border-gold/40 mb-3">
                                        <ShieldCheck size={14} />
                                        <span>Technical Engineering Support</span>
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white leading-tight">
                                        Need Specific Guidance on {blog.category}?
                                    </h3>
                                    <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                        Our certified technical advisors assist consultants with architectural submittals, life-safety schedule reviews, and code compliance across India.
                                    </p>

                                    <div className="mt-6 flex flex-wrap items-center gap-4">
                                        <Link
                                            to="/contact"
                                            className="btn-shimmer inline-flex items-center gap-2 rounded border border-gold bg-red px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-transform hover:-translate-y-0.5"
                                        >
                                            <span>Connect With Specialist</span>
                                            <ArrowRight size={14} />
                                        </Link>
                                        <a
                                            href={`tel:${company.phone}`}
                                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-gold transition-colors"
                                        >
                                            <Phone size={14} className="text-gold" />
                                            <span>{company.phone}</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>

                    {/* Related Blogs Section */}
                    <RelatedBlogsSection
                        relatedBlogs={relatedBlogs}
                        categoryTitle={blog.category}
                    />

                    {/* Bottom Back Button */}
                    <div className="mt-12 text-center">
                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy shadow-sm transition-all hover:border-gold hover:text-gold hover:-translate-y-0.5"
                        >
                            <ArrowLeft size={14} />
                            <span>Return to Blog &amp; Insights</span>
                        </Link>
                    </div>
                </Container>
            </div>
        </div>
    );
}
