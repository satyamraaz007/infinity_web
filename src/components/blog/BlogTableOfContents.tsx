import { useState, useEffect } from 'react';
import { ListOrdered, ChevronDown } from 'lucide-react';
import { BlogTableOfContentItem } from '@/types/blog';

export function BlogTableOfContents({
    items,
}: {
    items: BlogTableOfContentItem[];
}) {
    const [activeId, setActiveId] = useState<string>(items[0]?.id || '');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            {
                rootMargin: '-100px 0% -65% 0%',
                threshold: 0.1,
            }
        );

        items.forEach(item => {
            const el = document.getElementById(item.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [items]);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            const yOffset = -110;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
            setActiveId(id);
            setMobileOpen(false);
        }
    };

    if (!items || items.length === 0) return null;

    return (
        <>
            {/* Mobile Collapsible TOC */}
            <div className="lg:hidden mb-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <button
                    type="button"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-navy"
                >
                    <div className="flex items-center gap-2 text-gold">
                        <ListOrdered size={16} />
                        <span className="text-navy">Table of Contents</span>
                    </div>
                    <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${mobileOpen ? 'rotate-180 text-gold' : 'text-slate-400'}`}
                    />
                </button>

                {mobileOpen && (
                    <nav className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                        {items.map(item => {
                            const isActive = activeId === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => scrollTo(item.id)}
                                    className={`block w-full text-left py-1.5 text-xs transition-colors ${
                                        isActive ? 'font-bold text-gold' : 'text-slate-600 hover:text-navy'
                                    }`}
                                >
                                    {item.title}
                                </button>
                            );
                        })}
                    </nav>
                )}
            </div>

            {/* Desktop Sticky Sidebar TOC */}
            <div className="hidden lg:block sticky top-[110px] rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 pb-3.5 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-navy">
                    <ListOrdered size={16} className="text-gold" />
                    <span>Table of Contents</span>
                </div>

                <nav className="mt-4 space-y-2.5">
                    {items.map(item => {
                        const isActive = activeId === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => scrollTo(item.id)}
                                className={`group flex w-full items-start text-left text-xs transition-all duration-200 ${
                                    isActive
                                        ? 'font-bold text-navy pl-3 border-l-2 border-gold -ml-[1px]'
                                        : 'text-slate-500 hover:text-navy pl-3 border-l-2 border-transparent'
                                }`}
                            >
                                <span className="line-clamp-2 leading-relaxed group-hover:underline">
                                    {item.title}
                                </span>
                            </button>
                        );
                    })}
                </nav>

                {/* Quick Consultation Badge */}
                <div className="mt-8 rounded-lg bg-navy/95 p-4 text-white">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gold mb-1">
                        Project Consultation
                    </div>
                    <p className="text-xs text-white/80 leading-relaxed">
                        Need tailored drawings or specifications for your building?
                    </p>
                    <a
                        href="#consultation-cta"
                        className="mt-3 inline-block text-xs font-bold text-gold hover:text-white uppercase tracking-wider transition-colors"
                    >
                        Request Advisory &rarr;
                    </a>
                </div>
            </div>
        </>
    );
}
