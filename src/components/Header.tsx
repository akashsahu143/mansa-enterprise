import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Search,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { useCatalog } from '../context/CatalogContext';
import { filterProducts } from '../utils/catalogLogic';
import { SmartImage } from './SmartImage';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Header() {
  const { sectors } = useCatalog();
  const location = useLocation();
  const navigate = useNavigate();

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSectorsOpen, setMobileSectorsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const megaRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const quickResults = searchQuery.trim().length >= 2
    ? filterProducts(sectors, { query: searchQuery }).slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
      isActive
        ? 'text-[#092D62] border-[#092D62]'
        : 'text-[#202938] border-transparent hover:text-[#164E91] hover:border-[#164E91]/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 lg:h-[74px]">
          {/* Zone 1: Original Mansa Enterprises Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E91] rounded"
            aria-label="Mansa Enterprises Home"
          >
            <img
              src={COMPANY.logo}
              alt="Mansa Enterprises Logo"
              className="h-9 sm:h-10 lg:h-11 w-auto object-contain"
            />
          </Link>

          {/* Zone 2: Desktop Navigation + Sectors Mega-Menu */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Our Sectors Mega-Menu Trigger */}
            <div ref={megaRef} className="relative">
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="sectors-mega-menu"
                onClick={() => setMegaOpen((o) => !o)}
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  location.pathname.startsWith('/sectors') || megaOpen
                    ? 'text-[#092D62] border-[#092D62]'
                    : 'text-[#202938] border-transparent hover:text-[#164E91]'
                }`}
              >
                Our Sectors
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${megaOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div
                  id="sectors-mega-menu"
                  className="fixed left-1/2 -translate-x-1/2 top-[74px] w-[min(1260px,calc(100vw-2rem))] max-h-[calc(100vh-5.5rem)] overflow-y-auto bg-white border border-slate-200 rounded-b-xl shadow-2xl p-6 z-50"
                >
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                    <div>
                      <p className="text-sm font-bold text-[#092D62]">
                        Our Sectors
                      </p>
                      <p className="text-xs text-[#526074] mt-0.5">
                        Select any sector to explore subcategories, product catalogues, and procurement options.
                      </p>
                    </div>
                    <Link
                      to="/sectors"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap"
                    >
                      View All Sectors
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                    {sectors.map((sector) => (
                      <Link
                        key={sector.slug}
                        to={`/sectors/${sector.slug}`}
                        className="group flex items-center gap-3 p-2.5 rounded-lg border border-slate-100 hover:border-[#164E91]/40 hover:bg-[#F4F6F9] transition-colors"
                      >
                        <div className="w-16 h-12 rounded bg-white border border-slate-200 overflow-hidden shrink-0 p-1">
                          <SmartImage
                            src={sector.heroImage}
                            alt={sector.name}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#092D62] group-hover:text-[#164E91] truncate">
                            {sector.shortName}
                          </div>
                          <div className="text-xs text-[#526074] truncate">
                            {sector.tagline}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
            <NavLink to="/projects" className={navLinkClass}>
              Projects
            </NavLink>
            <NavLink to="/certifications" className={navLinkClass}>
              Certifications
            </NavLink>
            <NavLink to="/infrastructure" className={navLinkClass}>
              Infrastructure
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
          </nav>

          {/* Zone 3: Search, Official Phone & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products across all sectors"
              className="p-2.5 rounded-md text-[#202938] hover:bg-[#F4F6F9] hover:text-[#092D62] transition-colors"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </button>

            <ThemeSwitcher variant="dropdown" />

            <a
              href={COMPANY.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D62] hover:text-[#164E91] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#168B58]" aria-hidden="true" />
              {COMPANY.phoneDisplay}
            </a>

            <Link
              to="/request-quote"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#092D62] text-white text-xs sm:text-sm font-semibold hover:bg-[#164E91] transition-colors whitespace-nowrap shrink-0"
            >
              Request a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#092D62] hover:bg-[#F4F6F9] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Global Product Search Bar */}
      {searchOpen && (
        <div className="border-t border-slate-200 bg-[#F4F6F9] py-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#526074] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, subcategories, or sectors (e.g., Dual Desks, Autoclaves, Tractors)..."
                  aria-label="Global product search"
                  className="w-full pl-10 pr-4 py-2.5 rounded-md border border-slate-300 bg-white text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] transition-colors whitespace-nowrap"
              >
                Search
              </button>
            </form>

            {quickResults.length > 0 && (
              <div className="mt-3 bg-white border border-slate-200 rounded-md divide-y divide-slate-100 shadow-sm">
                {quickResults.map((res) => (
                  <Link
                    key={`${res.product.sectorSlug}/${res.product.subcategorySlug}/${res.product.slug}`}
                    to={`/products/${res.product.sectorSlug}/${res.product.subcategorySlug}/${res.product.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#F4F6F9] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#092D62] truncate">{res.product.name}</div>
                      <div className="text-xs text-[#526074] truncate">
                        {res.sectorName} / {res.subcategoryName}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#164E91] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
                <Link
                  to={`/products?q=${encodeURIComponent(searchQuery.trim())}`}
                  className="block px-4 py-2.5 text-center text-xs font-semibold text-[#164E91] hover:bg-[#F4F6F9]"
                >
                  View all matching results in Product Catalogue
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
            <Link to="/" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              Home
            </Link>
            <Link to="/about" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              About Us
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileSectorsOpen}
                onClick={() => setMobileSectorsOpen((o) => !o)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]"
              >
                <span>Our Sectors</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${mobileSectorsOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {mobileSectorsOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  <Link
                    to="/sectors"
                    className="block px-3 py-2 rounded text-sm font-semibold text-[#164E91] hover:bg-[#F4F6F9]"
                  >
                    All Sectors
                  </Link>
                  {sectors.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/sectors/${s.slug}`}
                      className="block px-3 py-2 rounded text-sm text-[#202938] hover:bg-[#F4F6F9]"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/products" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              Products Catalogue
            </Link>
            <Link to="/projects" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              Projects & Experience
            </Link>
            <Link to="/certifications" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              Certifications
            </Link>
            <Link to="/infrastructure" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              Infrastructure
            </Link>
            <Link to="/contact" className="block px-3 py-3 rounded-md text-base font-medium text-[#202938] hover:bg-[#F4F6F9]">
              Contact Us
            </Link>

            <div className="pt-2 border-t border-slate-200">
              <ThemeSwitcher variant="segmented" />
            </div>

            <div className="pt-4 mt-3 border-t border-slate-200 space-y-2.5">
              <Link
                to="/request-quote"
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91]"
              >
                Request a Quote
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-md border border-slate-300 text-sm font-semibold text-[#092D62]"
                >
                  <Phone className="w-4 h-4 text-[#168B58]" aria-hidden="true" />
                  Call Us
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-3 rounded-md bg-[#168B58] text-white text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
