import { useState } from 'react';
import { getAllBlogs, getAllBlogCategories, getFeaturedBlog } from '@/data/blogs';
import { Container } from '@/components/common/Container';
import { PageBanner } from '@/components/common/PageBanner';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogFeaturedCard } from '@/components/blog/BlogFeaturedCard';
import { BlogNewsletterCTA } from '@/components/blog/BlogNewsletterCTA';
import { ContactCTA } from '@/components/home/ContactCTA';
import { MotionReveal, MotionStaggerContainer, MotionStaggerItem } from '@/components/common/MotionReveal';
import { Search, BookOpen, Layers } from 'lucide-react';

export function BlogPage() {
    const allBlogs = getAllBlogs();
    const categories = getAllBlogCategories();
    const featuredBlog = getFeaturedBlog();

    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredBlogs = allBlogs.filter(blog => {
        const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
        const matchesSearch =
            blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            blog.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
            blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
            blog.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            blog.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-[#f5f6f8]">
            {/* Page Banner */}
            <PageBanner
                eyebrow="Knowledge & Engineering Journal"
                title="Blog & Insights"
                image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            />

            {/* Sticky Filter & Search Bar */}
            <div className="sticky top-[86px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
                <Container className="py-4">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        {/* Category Filter Pills */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                            {categories.map(cat => {
                                const isSelected = selectedCategory === cat;
                                return (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`shrink-0 rounded px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                                            isSelected
                                                ? 'bg-navy text-gold shadow-sm'
                                                : 'bg-paper text-muted hover:bg-slate-200 hover:text-navy'
                                        }`}
                                    >
                                        {cat} {cat === 'All' && `(${allBlogs.length})`}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search Input */}
                        <div className="relative w-full lg:w-72">
                            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search articles, standards, codes..."
                                className="w-full rounded-md border border-slate-300 bg-paper py-2 pl-9 pr-3 text-xs text-navy placeholder-slate-400 focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
                            />
                        </div>
                    </div>
                </Container>
            </div>

            {/* Main Content Section */}
            <section className="py-12 sm:py-16">
                <Container>
                    {/* Featured Article Card (shown when on "All" and no search active) */}
                    {selectedCategory === 'All' && searchTerm === '' && featuredBlog && (
                        <div className="mb-14 sm:mb-18">
                            <MotionReveal direction="up" duration={0.65}>
                                <BlogFeaturedCard blog={featuredBlog} />
                            </MotionReveal>
                        </div>
                    )}

                    {/* Section Header */}
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
                        <div className="flex items-center gap-2.5">
                            <BookOpen size={18} className="text-gold" />
                            <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-navy">
                                {selectedCategory === 'All' ? 'All Engineering Articles' : `${selectedCategory} Articles`}
                            </h2>
                            <span className="rounded bg-navy px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                                {filteredBlogs.length} {filteredBlogs.length === 1 ? 'Article' : 'Articles'}
                            </span>
                        </div>

                        {(selectedCategory !== 'All' || searchTerm !== '') && (
                            <button
                                type="button"
                                onClick={() => { setSelectedCategory('All'); setSearchTerm(''); }}
                                className="text-xs font-bold text-gold hover:underline"
                            >
                                Clear Filters
                            </button>
                        )}
                    </div>

                    {/* Blog Cards Grid */}
                    {filteredBlogs.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center text-muted">
                            <Layers size={40} className="mx-auto text-slate-300 mb-3" />
                            <h3 className="text-lg font-bold text-navy">No articles match your criteria</h3>
                            <p className="mt-1 text-sm text-muted">
                                Try searching for topics like &ldquo;curtains&rdquo;, &ldquo;glass&rdquo;, &ldquo;panic&rdquo;, &ldquo;codes&rdquo;, or &ldquo;LED&rdquo;.
                            </p>
                            <button
                                type="button"
                                onClick={() => { setSelectedCategory('All'); setSearchTerm(''); }}
                                className="mt-4 rounded bg-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-gold hover:bg-blue"
                            >
                                Reset Search
                            </button>
                        </div>
                    ) : (
                        <MotionStaggerContainer
                            staggerDelay={0.08}
                            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {filteredBlogs.map(blog => (
                                <MotionStaggerItem key={blog.slug}>
                                    <BlogCard blog={blog} />
                                </MotionStaggerItem>
                            ))}
                        </MotionStaggerContainer>
                    )}

                    {/* Newsletter Subscription Box */}
                    <BlogNewsletterCTA />
                </Container>
            </section>

            {/* General Contact CTA */}
            <ContactCTA />
        </div>
    );
}
