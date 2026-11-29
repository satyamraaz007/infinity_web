import { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, Phone, X, ChevronDown, ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { company } from '@/data/company';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { IconByName } from '@/components/common/IconByName';
import logo from '@/assets/logos/infinity_logo.png';

export function Navbar() {
    const [open, setOpen] = useState(false);
    const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
    const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

    const location = useLocation();
    const scrolled = useScrollPosition() > 16;
    const dropdownRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Close menus on route change
    useEffect(() => {
        setOpen(false);
        setProductsDropdownOpen(false);
    }, [location.pathname]);

    // Handle ESC key to close dropdown menu
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setProductsDropdownOpen(false);
                setOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setProductsDropdownOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setProductsDropdownOpen(false);
        }, 180);
    };

    const productsNavItem = navigation.find(n => n.isMegaMenu);
    const isProductsActive = location.pathname.startsWith('/products');

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b border-gold/70 bg-navy transition-all duration-300 ${
                scrolled ? 'shadow-2xl shadow-navy/80 bg-navy/98 backdrop-blur-md' : 'bg-navy'
            }`}
        >
            <div className="mx-auto flex h-[86px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
                {/* Brand Logo */}
                <NavLink
                    to="/"
                    onClick={() => setOpen(false)}
                    aria-label="Infinity Engineering home"
                    className="group relative flex items-center transition-transform hover:opacity-95"
                >
                    <img
                        src={logo}
                        className="h-[52px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        alt="Infinity Engineering"
                    />
                </NavLink>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
                    {navigation.map(item => {
                        if (item.isMegaMenu) {
                            return (
                                <div
                                    key={item.label}
                                    className="relative py-6"
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <NavLink
                                        to={item.href}
                                        className={`inline-flex items-center gap-1.5 text-[14px] xl:text-[15px] font-semibold tracking-wide transition-colors ${
                                            isProductsActive || productsDropdownOpen ? 'text-gold' : 'text-white/90 hover:text-gold'
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        <ChevronDown
                                            size={15}
                                            className={`transition-transform duration-200 ${
                                                productsDropdownOpen ? 'rotate-180 text-gold' : 'text-white/60'
                                            }`}
                                        />
                                    </NavLink>

                                    {/* Desktop Products Dropdown - Only Main Products */}
                                    {productsDropdownOpen && productsNavItem?.categories && (
                                        <div
                                            ref={dropdownRef}
                                            className="absolute left-1/2 -translate-x-1/2 top-full w-[450px] pt-2 z-50 animate-fadeIn"
                                        >
                                            <div
                                                style={{ backgroundColor: '#091d38' }}
                                                className="rounded-xl border-2 border-gold/60 bg-[#091d38] p-4 shadow-2xl shadow-black ring-1 ring-gold/20"
                                            >
                                                {/* Dropdown Header */}
                                                <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2.5 px-2">
                                                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                                                        Main Products
                                                    </span>
                                                    <span className="text-[11px] font-medium text-slate-300">
                                                        {productsNavItem.categories.length} Specialized Lines
                                                    </span>
                                                </div>

                                                {/* Main Products List - No Sub-products */}
                                                <div className="space-y-1.5">
                                                    {productsNavItem.categories.map(cat => (
                                                        <Link
                                                            key={cat.slug}
                                                            to={`/products/${cat.slug}`}
                                                            onClick={() => setProductsDropdownOpen(false)}
                                                            className="group flex items-center justify-between rounded-lg p-2.5 transition-all duration-200 hover:bg-[#103b70] hover:border-gold/60 border border-transparent"
                                                        >
                                                            <div className="flex items-center gap-3.5">
                                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold border border-gold/40 group-hover:bg-gold group-hover:text-[#091d38] transition-all duration-200">
                                                                    <IconByName name={cat.icon} size={19} />
                                                                </div>
                                                                <div>
                                                                    <div className="text-sm font-bold text-white group-hover:text-gold transition-colors">
                                                                        {cat.title}
                                                                    </div>
                                                                    <div className="text-[11px] text-slate-300 line-clamp-1 group-hover:text-white transition-colors">
                                                                        {cat.description}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <ChevronRight
                                                                size={16}
                                                                className="text-white/50 group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0 ml-2"
                                                            />
                                                        </Link>
                                                    ))}
                                                </div>

                                                {/* Dropdown Footer */}
                                                <div className="mt-3 border-t border-white/15 pt-3 px-2 flex items-center justify-between text-xs">
                                                    <span className="text-slate-300 flex items-center gap-1.5 text-[11px]">
                                                        <ShieldCheck size={14} className="text-gold" />
                                                        <span>Certified BS EN / UL / CE</span>
                                                    </span>
                                                    <Link
                                                        to="/products"
                                                        onClick={() => setProductsDropdownOpen(false)}
                                                        className="font-bold text-gold hover:text-white uppercase tracking-wider flex items-center gap-1 transition-colors text-[11px]"
                                                    >
                                                        <span>View Catalog</span>
                                                        <ArrowRight size={13} />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        return (
                            <NavLink
                                key={item.href}
                                to={item.href}
                                className={({ isActive }) =>
                                    `text-[14px] xl:text-[15px] font-semibold tracking-wide transition-colors ${
                                        isActive ? 'text-gold' : 'text-white/90 hover:text-gold'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Right Call-To-Action Button */}
                <div className="hidden items-center gap-4 sm:flex">
                    <a
                        href={`tel:${company.phone}`}
                        className="group flex items-center gap-2 rounded-sm border border-gold/90 bg-red px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white shadow-md transition-all duration-300 hover:bg-red/90 hover:-translate-y-0.5 hover:shadow-red/20 hover:border-gold"
                    >
                        <Phone size={14} className="transition-transform group-hover:rotate-12" />
                        <span>{company.phone}</span>
                    </a>
                </div>

                {/* Mobile Hamburger Toggle Button */}
                <button
                    className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                >
                    {open ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Navigation Drawer */}
            {open && (
                <div className="max-h-[calc(100vh-86px)] overflow-y-auto border-t border-white/10 bg-[#07172c] px-5 py-6 lg:hidden">
                    <nav className="flex flex-col space-y-1">
                        {navigation.map(item => {
                            if (item.isMegaMenu) {
                                return (
                                    <div key={item.label} className="border-b border-white/10 pb-2">
                                        {/* Products Main Toggle */}
                                        <div className="flex items-center justify-between py-3">
                                            <NavLink
                                                to={item.href}
                                                onClick={() => setOpen(false)}
                                                className={`text-base font-bold uppercase tracking-wide ${
                                                    isProductsActive ? 'text-gold' : 'text-white'
                                                }`}
                                            >
                                                {item.label}
                                            </NavLink>
                                            <button
                                                type="button"
                                                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                                                className="p-1.5 text-white/80 hover:text-gold"
                                                aria-label="Toggle products dropdown"
                                            >
                                                <ChevronDown
                                                    size={18}
                                                    className={`transition-transform duration-200 ${
                                                        mobileProductsOpen ? 'rotate-180 text-gold' : ''
                                                    }`}
                                                />
                                            </button>
                                        </div>

                                        {/* Only Main Products in Mobile (No sub-products) */}
                                        {mobileProductsOpen && item.categories && (
                                            <div className="mt-1 space-y-2 pl-2 border-l-2 border-gold/40">
                                                <Link
                                                    to="/products"
                                                    onClick={() => setOpen(false)}
                                                    className="block rounded bg-gold/15 p-2.5 text-center text-xs font-bold uppercase tracking-wider text-gold border border-gold/40 mb-2"
                                                >
                                                    View All Products Catalog &rarr;
                                                </Link>

                                                {item.categories.map(cat => (
                                                    <Link
                                                        key={cat.slug}
                                                        to={`/products/${cat.slug}`}
                                                        onClick={() => setOpen(false)}
                                                        className="flex items-center justify-between rounded-lg p-2.5 text-sm font-semibold text-white hover:bg-[#103b70] hover:text-gold transition-colors bg-[#091d38] border border-white/10"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gold/15 text-gold">
                                                                <IconByName name={cat.icon} size={16} />
                                                            </div>
                                                            <div>
                                                                <div className="font-bold text-white">
                                                                    {cat.title}
                                                                </div>
                                                                <div className="text-[11px] text-slate-300">
                                                                    {cat.description}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <ChevronRight size={15} className="text-white/40 shrink-0 ml-2" />
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            }

                            return (
                                <NavLink
                                    key={item.href}
                                    to={item.href}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `border-b border-white/10 py-3 text-base font-bold uppercase tracking-wide ${
                                            isActive ? 'text-gold' : 'text-white hover:text-gold'
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            );
                        })}
                    </nav>

                    {/* Mobile Phone Call Button */}
                    <a
                        href={`tel:${company.phone}`}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded border border-gold bg-red px-5 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white shadow-md"
                    >
                        <Phone size={16} />
                        <span>{company.phone}</span>
                    </a>
                </div>
            )}
        </header>
    );
}
