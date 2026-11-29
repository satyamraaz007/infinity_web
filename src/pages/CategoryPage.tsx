import { useParams, Link, Navigate } from 'react-router-dom';
import { getCategoryBySlug, getAllCategories } from '@/data/products';
import { Container } from '@/components/common/Container';
import { ContactCTA } from '@/components/home/ContactCTA';
import {
    ChevronRight,
    ShieldCheck,
    CheckCircle2,
    ArrowRight,
    Award,
    FileCheck2,
    Sparkles,
    ExternalLink
} from 'lucide-react';
import { IconByName } from '@/components/common/IconByName';
import cooperLogo from '@/assets/logos/cooper_logo.png';
import { company } from '@/data/company';

export function CategoryPage() {
    const { categorySlug } = useParams<{ categorySlug: string }>();
    const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
    const allCategories = getAllCategories();

    if (!category) {
        return <Navigate to="/products" replace />;
    }

    return (
        <div className="bg-[#f5f6f8]">
            {/* Breadcrumb Navigation Bar */}
            <div className="border-b border-slate-200 bg-white py-3">
                <Container className="flex items-center gap-1.5 text-xs text-muted">
                    <Link to="/" className="hover:text-navy transition-colors font-medium">Home</Link>
                    <ChevronRight size={13} className="text-slate-400" />
                    <Link to="/products" className="hover:text-navy transition-colors font-medium">Products</Link>
                    <ChevronRight size={13} className="text-slate-400" />
                    <span className="font-bold text-navy">{category.title}</span>
                </Container>
            </div>

            {/* Hero Section: Image with Title in H1 Tag */}
            <section className="relative overflow-hidden bg-navy text-white">
                {/* Hero Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={category.heroImage}
                        alt={category.title}
                        className="h-full w-full object-cover opacity-20 mix-blend-luminosity filter blur-[1px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-[#0b2447]/90" />
                </div>

                <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Hero Text Content */}
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 rounded bg-gold/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-gold border border-gold/40 mb-5">
                                <IconByName name={category.icon} size={15} />
                                <span>{category.eyebrow}</span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-tight">
                                {category.title}
                            </h1>

                            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                                {category.description}
                            </p>

                            {/* Trust Signals */}
                            <div className="mt-8 flex flex-wrap gap-5 text-xs font-semibold text-white/90">
                                <span className="flex items-center gap-2 rounded bg-white/5 border border-white/10 px-3 py-1.5">
                                    <CheckCircle2 size={16} className="text-gold shrink-0" />
                                    <span>{category.products.length} Engineered Sub-Systems</span>
                                </span>
                                <span className="flex items-center gap-2 rounded bg-white/5 border border-white/10 px-3 py-1.5">
                                    <ShieldCheck size={16} className="text-gold shrink-0" />
                                    <span>Tested & Certified to BS EN, UL, CE</span>
                                </span>
                            </div>
                        </div>

                        {/* Hero Featured Image Card */}
                        <div className="lg:col-span-5">
                            <div className="relative group overflow-hidden rounded-2xl border-2 border-gold/40 shadow-2xl bg-navy/60">
                                <div className="aspect-[4/3] w-full overflow-hidden">
                                    <img
                                        src={category.heroImage}
                                        alt={category.title}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent pointer-events-none" />
                                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                                    <span className="rounded bg-navy/90 px-3 py-1 font-bold uppercase tracking-wider text-gold border border-gold/40 backdrop-blur-sm">
                                        Certified Product Line
                                    </span>
                                    <span className="text-white/80 font-medium">
                                        {category.products.length} Sub-Products
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Quick Category Switcher Tabs */}
            <div className="border-b border-slate-200 bg-white sticky top-[86px] z-20 shadow-sm">
                <Container className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-none">
                    <Link
                        to="/products"
                        className="shrink-0 rounded px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-muted hover:bg-slate-100 hover:text-navy transition-colors"
                    >
                        All Categories
                    </Link>
                    {allCategories.map(cat => {
                        const isActive = cat.slug === category.slug;
                        return (
                            <Link
                                key={cat.slug}
                                to={`/products/${cat.slug}`}
                                className={`shrink-0 rounded px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                                    isActive
                                        ? 'bg-navy text-gold shadow-sm font-extrabold'
                                        : 'text-muted hover:bg-slate-100 hover:text-navy'
                                }`}
                            >
                                {cat.title}
                            </Link>
                        );
                    })}
                </Container>
            </div>

            {/* Sub-Products Section */}
            <section className="py-16 sm:py-20 lg:py-24">
                <Container>
                    {/* Section Header */}
                    <div className="mb-12 sm:mb-16">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                            Engineered Sub-Products
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-navy mt-1">
                            Available Systems in {category.title}
                        </h2>
                        <p className="mt-2 text-sm text-muted max-w-2xl">
                            Each sub-system is custom-engineered and fabricated to exacting project dimensions, tested against international life-safety standards, and supported by our certified installation team.
                        </p>
                    </div>

                    {/* Sequential List of Sub-Products */}
                    <div className="space-y-12 sm:space-y-16">
                        {category.products.map((product, idx) => (
                            <div
                                key={product.slug}
                                id={product.slug}
                                className="group rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all duration-300"
                            >
                                {/* 1. At first: The Title of the Sub-Product */}
                                <div className="mb-6 sm:mb-8 pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                                                Sub-Product 0{idx + 1}
                                            </span>
                                            <span className="text-slate-300">•</span>
                                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                                {product.tagline}
                                            </span>
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-navy">
                                            {product.title}
                                        </h2>
                                    </div>
                                    {product.badge && (
                                        <div className="shrink-0 self-start sm:self-center">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold border border-gold/40 shadow-sm">
                                                <ShieldCheck size={14} className="text-gold" />
                                                <span>{product.badge}</span>
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* 2. Two-Column Split: Left Image + Right Description with View Button */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                    {/* Left Half Section: The Image of that Product */}
                                    <div className="relative group/img overflow-hidden rounded-xl border border-slate-200 shadow-md bg-slate-100">
                                        <div className="aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden">
                                            <img
                                                src={product.heroImage}
                                                alt={product.title}
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105"
                                                loading="lazy"
                                            />
                                        </div>
                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                        <div className="absolute bottom-3 left-3 rounded bg-navy/90 backdrop-blur-sm px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white border border-white/20">
                                            {product.badge || 'Engineered System'}
                                        </div>
                                    </div>

                                    {/* Right Half Section: Description of the Product with View Button */}
                                    <div className="flex flex-col justify-between space-y-6">
                                        <div>
                                            {/* Primary Overview */}
                                            <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                                                {product.overview}
                                            </p>

                                            {/* Secondary Description Paragraph */}
                                            {product.fullDescription && product.fullDescription[0] && (
                                                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                                                    {product.fullDescription[0]}
                                                </p>
                                            )}

                                            {/* Key Specifications Grid */}
                                            {product.quickSpecs && product.quickSpecs.length > 0 && (
                                                <div className="mt-6 rounded-lg bg-slate-50 border border-slate-200/80 p-4">
                                                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy mb-3 flex items-center gap-1.5">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                                                        <span>Key Engineering Specifications</span>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {product.quickSpecs.slice(0, 4).map(spec => (
                                                            <div key={spec.label} className="border-l-2 border-gold pl-2.5">
                                                                <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
                                                                    {spec.label}
                                                                </div>
                                                                <div className="text-xs sm:text-sm font-bold text-navy truncate">
                                                                    {spec.value}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Highlight Feature Pills */}
                                            {product.features && product.features.length > 0 && (
                                                <div className="mt-5 flex flex-wrap gap-2">
                                                    {product.features.slice(0, 3).map(f => (
                                                        <span
                                                            key={f.title}
                                                            className="inline-flex items-center gap-1.5 rounded-md bg-white border border-slate-200 px-2.5 py-1 text-xs text-slate-700 shadow-2xs"
                                                        >
                                                            <CheckCircle2 size={13} className="text-gold shrink-0" />
                                                            <span className="font-semibold text-navy">{f.title}</span>
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        {/* View Button */}
                                        <div className="pt-2">
                                            <Link
                                                to={`/products/${category.slug}/${product.slug}`}
                                                className="group/btn inline-flex items-center gap-3 rounded-md bg-navy px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md hover:bg-navy/90 hover:shadow-lg hover:shadow-navy/20 hover:-translate-y-0.5 transition-all duration-300 border border-gold/40"
                                            >
                                                <span>View Product</span>
                                                <ArrowRight
                                                    size={16}
                                                    className="text-gold transition-transform duration-300 group-hover/btn:translate-x-1.5"
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* 3. Associated Brand Copper Logo Section */}
                    <section className="mt-16 sm:mt-24 rounded-2xl border-2 border-gold/50 bg-gradient-to-br from-[#07172c] via-navy to-[#0a2345] p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
                        {/* Ambient glow decoration */}
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
                        <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-blue/15 blur-3xl pointer-events-none" />

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                            {/* Brand Logo Presentation */}
                            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-white/15 pb-8 lg:pb-0 lg:pr-8">
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-3 flex items-center gap-1.5">
                                    <Sparkles size={13} />
                                    <span>Associated Brand</span>
                                </span>
                                <div className="bg-white rounded-xl p-5 shadow-xl border border-gold/40 inline-flex items-center justify-center max-w-[280px] w-full">
                                    <img
                                        src={cooperLogo}
                                        alt="Coopers Fire UK Logo"
                                        className="h-14 sm:h-16 w-auto object-contain"
                                    />
                                </div>
                                <span className="mt-4 text-xs font-semibold text-slate-300">
                                    {company.partner}
                                </span>
                            </div>

                            {/* Brand Partnership Details */}
                            <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
                                <div>
                                    <div className="inline-flex items-center gap-2 rounded bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold border border-gold/30 mb-2">
                                        <ShieldCheck size={14} />
                                        <span>Coopers Fire Limited UK Partnership</span>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase tracking-wide text-white">
                                        World Leaders in Fire & Smoke Containment Systems
                                    </h3>
                                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-300">
                                        Infinity Engineering is proud to be the exclusive certified partner of Coopers Fire, UK — the international pioneer of high-performance fire curtain and smoke barrier systems. Together, we engineer, fabricate, install, and certify life-safety architectural enclosures in accordance with BS EN 1634, UL 10D, and ISO 9001 standards.
                                    </p>
                                </div>

                                {/* Certification & Assurance Badges */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                                    <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                        <div className="flex items-center gap-2 font-bold text-gold mb-1">
                                            <Award size={15} />
                                            <span>BS EN & UL Certified</span>
                                        </div>
                                        <div className="text-[11px] text-white/70">
                                            Tested by Warringtonfire, UL LLC & Efectis
                                        </div>
                                    </div>
                                    <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                        <div className="flex items-center gap-2 font-bold text-gold mb-1">
                                            <ShieldCheck size={15} />
                                            <span>Gravity Fail-Safe</span>
                                        </div>
                                        <div className="text-[11px] text-white/70">
                                            Total mains power loss operational safety
                                        </div>
                                    </div>
                                    <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                                        <div className="flex items-center gap-2 font-bold text-gold mb-1">
                                            <FileCheck2 size={15} />
                                            <span>Engineering Support</span>
                                        </div>
                                        <div className="text-[11px] text-white/70">
                                            Direct OEM technical dossier & AMC
                                        </div>
                                    </div>
                                </div>

                                {/* Action Link */}
                                <div className="pt-2 flex flex-wrap items-center gap-4">
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center gap-2 rounded bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-navy hover:bg-gold/90 transition-colors shadow-md"
                                    >
                                        <span>Consult Coopers Fire Specialist</span>
                                        <ArrowRight size={14} />
                                    </Link>
                                    <a
                                        href="https://www.coopersfire.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-gold transition-colors"
                                    >
                                        <span>Visit Official Coopers Fire UK</span>
                                        <ExternalLink size={13} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </Container>
            </section>

            {/* Contact CTA */}
            <ContactCTA />
        </div>
    );
}
