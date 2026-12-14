import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ZoomIn,
  Building2,
  Award,
  ShieldCheck,
  CheckCircle2,
  Pencil,
  Plus,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { CERTIFICATIONS } from '../data/certifications';
import { PROJECTS } from '../data/projects';
import { FEATURED_PRODUCT_KEYS } from '../data/catalog';
import { useCatalog } from '../context/CatalogContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { findProduct } from '../utils/catalogLogic';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SmartImage } from '../components/SmartImage';
import { ProductCard } from '../components/ProductCard';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

export function HomePage() {
  const { sectors, banner } = useCatalog();
  const { isAdmin, openModal } = useAdminAuth();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useDocumentMeta({
    title: 'Mansa Enterprises – Integrated Manufacturing & Supply Solutions Since 1987',
    description:
      'Mansa Enterprises, Ranchi (Est. 1987) — ISO 9001:2015 certified manufacturer and institutional supplier across 12 sectors including TEXON furniture, medical equipment, agriculture, hospitality, IT, solar, uniforms, office supplies, industrial engineering, and packaging.',
  });

  const featuredItems = FEATURED_PRODUCT_KEYS.map(([sSlug, subSlug, pSlug]) =>
    findProduct(sectors, sSlug, subSlug, pSlug)
  ).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const projectHighlights = PROJECTS.slice(0, 4);
  const projectLightboxItems: LightboxItem[] = projectHighlights.map((p) => ({
    src: p.image,
    title: p.title,
    subtitle: `${p.department} · ${p.referenceDoc}`,
  }));

  const totalSubcategories = sectors.reduce((acc, s) => acc + s.subcategories.length, 0);
  const totalProducts = sectors.reduce(
    (acc, s) => acc + s.subcategories.reduce((subAcc, sc) => subAcc + sc.products.length, 0),
    0
  );

  return (
    <div>
      {/* SECTION 2: HERO BANNER */}
      <section className="relative bg-[#092D62] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/company/ranchi-warehouse.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#092D62] via-[#092D62]/95 to-[#092D62]/75"
          aria-hidden="true"
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-[#86EFAC] tracking-wide mb-3">
                {banner.announcement}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-extrabold leading-[1.12] tracking-tight text-white max-w-3xl">
                {banner.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                {banner.supportingText}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white text-[#092D62] text-sm font-bold hover:bg-[#F4F6F9] transition-colors whitespace-nowrap"
                >
                  Explore Our Products
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Contact Our Team
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white/95 hover:text-[#86EFAC] transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#168B58]" aria-hidden="true" />
                  {COMPANY.phoneDisplay}
                </a>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'banner-editor' })}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-white/30 bg-white/10 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    Edit Hero Banner
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-white rounded-lg p-3 sm:p-4 shadow-xl border border-white/15">
                <div className="aspect-[16/10] rounded overflow-hidden bg-[#F4F6F9]">
                  <SmartImage
                    src="/images/company/ranchi-warehouse.jpg"
                    alt="Mansa Enterprises 30,480 sq. ft. Ranchi Warehouse and Supply Infrastructure"
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-4 text-[#202938]">
                  <div>
                    <p className="text-xs font-semibold text-[#092D62]">
                      Kokar Manufacturing Unit & 30,480 sq. ft. Warehouse
                    </p>
                    <p className="text-xs text-[#526074] mt-0.5">
                      Ranchi, Jharkhand · Registered GeM Seller ({COMPANY.furnitureBrand})
                    </p>
                  </div>
                  <Link
                    to="/infrastructure"
                    className="text-xs font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
                  >
                    Facilities →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Institutional Key Facts Strip (Full-Width Below Hero Split) */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">Since 1987</div>
              <div className="mt-1 text-xs sm:text-sm text-white/75">Over Three Decades of Supply Excellence</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">{sectors.length} Sectors</div>
              <div className="mt-1 text-xs sm:text-sm text-white/75">
                {totalSubcategories} Categories · {totalProducts}+ Institutional Products
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">30,480 sq. ft.</div>
              <div className="mt-1 text-xs sm:text-sm text-white/75">Dedicated Ranchi Warehouse & Manufacturing</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">11+ Standards</div>
              <div className="mt-1 text-xs sm:text-sm text-white/75">ISO, GMP, GreenGuard, RoHS, CE & NSIC</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT MANSA ENTERPRISES */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#168B58] tracking-wide mb-2">
                Established 1987 · Ranchi, Jharkhand
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D62] tracking-tight">
                About Mansa Enterprises
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base text-[#202938]/90 leading-relaxed">
                <p>{COMPANY.aboutParagraphs[0]}</p>
                <p>{COMPANY.aboutParagraphs[1]}</p>
                <p>{COMPANY.aboutParagraphs[4]}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#202938]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-1" aria-hidden="true" />
                  <span>Manufacturing, Production & Import</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-1" aria-hidden="true" />
                  <span>Government & Institutional Supply</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-1" aria-hidden="true" />
                  <span>GeM Registered Brand: TEXON</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-1" aria-hidden="true" />
                  <span>Dedicated R&D & Global Collaborations</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] transition-colors"
                >
                  Read Complete Company Profile
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/infrastructure"
                  className="text-sm font-semibold text-[#164E91] hover:text-[#092D62]"
                >
                  Explore Infrastructure & Facilities →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 bg-[#F4F6F9] border border-slate-200 rounded-lg p-3">
                  <div className="aspect-[16/9] rounded overflow-hidden bg-white">
                    <SmartImage
                      src="/images/company/ranchi-office.jpg"
                      alt="Mansa Enterprises Ranchi Corporate Office"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-[#526074]">
                    Corporate Administration & Operations — Ranchi, Jharkhand
                  </p>
                </div>
                <div className="bg-[#F4F6F9] border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
                  <Building2 className="w-6 h-6 text-[#164E91] mb-3" aria-hidden="true" />
                  <div>
                    <div className="text-lg font-bold text-[#092D62]">Brand TEXON</div>
                    <p className="text-xs text-[#526074] mt-1">
                      Registered institutional furniture brand on Government e-Marketplace (GeM).
                    </p>
                  </div>
                </div>
                <div className="bg-[#F4F6F9] border border-slate-200 rounded-lg p-4 flex flex-col justify-between">
                  <ShieldCheck className="w-6 h-6 text-[#168B58] mb-3" aria-hidden="true" />
                  <div>
                    <div className="text-lg font-bold text-[#092D62]">NSIC Enlisted</div>
                    <p className="text-xs text-[#526074] mt-1">
                      Government Purchase Enlistment across furniture, apparel, fabrication & machinery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SECTORS */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D62] tracking-tight">
                Our Sectors
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#526074] max-w-2xl">
                Explore dedicated manufacturing and institutional supply lines across education, healthcare,
                agriculture, rural development, sports, hospitality, IT, kitchens, uniforms, office stationery,
                industrial engineering, and warehousing.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openModal({ type: 'sector-editor', mode: 'create' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] transition-colors whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Sector
                </button>
              )}
              <Link
                to="/sectors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
              >
                View All Sector Directories
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, idx) => (
              <article
                key={sector.slug}
                className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164E91]/50 hover:shadow-md"
              >
                <Link
                  to={`/sectors/${sector.slug}`}
                  className="aspect-[4/3] w-full bg-white border-b border-slate-100 p-3 overflow-hidden flex items-center justify-center"
                >
                  <SmartImage
                    src={sector.heroImage}
                    alt={`${sector.name} — Mansa Enterprises`}
                    fallbackLabel={sector.name}
                    priority={idx < 3}
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-[#092D62] group-hover:text-[#164E91] transition-colors">
                    <Link to={`/sectors/${sector.slug}`}>{sector.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#526074] leading-relaxed line-clamp-3 flex-1">
                    {sector.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      to={`/sectors/${sector.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#092D62] group-hover:text-[#164E91]"
                    >
                      Explore More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => openModal({ type: 'sector-editor', mode: 'edit', sector })}
                        aria-label={`Edit sector ${sector.name}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 bg-[#F8FAFC] text-xs font-semibold text-[#092D62] hover:bg-slate-100"
                      >
                        <Pencil className="w-3 h-3" aria-hidden="true" />
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#168B58] tracking-wide mb-2">
              Institutional Reliability & Capability
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D62] tracking-tight">
              Why Choose Mansa Enterprises
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#526074]">
              Seven core operational pillars supporting government departments, schools, hospitals, and commercial buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY.whyChooseUs.map((item, idx) => (
              <div
                key={item.index}
                className={`p-6 rounded-lg border flex flex-col ${
                  idx === 0
                    ? 'lg:col-span-2 bg-[#f3f7f8] text-white border-[#092D62]'
                    : 'border-slate-200 bg-[#F4F6F9]/60'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    idx === 0 ? 'bg-[#f4f7f6] text-[#164e91]' : 'text-[#164E91]'
                  }`}
                >
                  {item.index}.
                </span>
                <h3
                  className={`mt-2 text-lg font-bold ${
                    idx === 0 ? 'text-[#092d62]' : 'text-[#092D62]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    idx === 0 ? 'text-[#526074]' : 'text-[#526074]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED PRODUCTS */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#164E91] tracking-wide mb-2">
                Selected Institutional Catalogue
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D62] tracking-tight">
                Featured Products Across Sectors
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
            >
              Browse Full Product Catalogue ({totalProducts}+)
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredItems.slice(0, 8).map((entry) => (
              <ProductCard
                key={`${entry.product.sectorSlug}/${entry.product.subcategorySlug}/${entry.product.slug}`}
                product={entry.product}
                sectorName={entry.sector.name}
                subcategoryName={entry.subcategory.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: OUR EXPERIENCE & WORK ORDERS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#168B58] tracking-wide mb-2">
                Documented Supply Execution
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D62] tracking-tight">
                Proven Experience & Past Work Orders
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#526074] max-w-2xl">
                Verified government purchase orders, GeM contracts, and departmental completion certificates
                from our official company profile. Click any document to zoom.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
            >
              View All Work Orders & Projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projectHighlights.map((proj, idx) => (
              <article
                key={proj.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Zoom work order document: ${proj.title}`}
                  className="group relative aspect-[4/3] w-full bg-white border-b border-slate-200 p-2 overflow-hidden flex items-center justify-center text-left"
                >
                  <SmartImage
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-200"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#092D62]/90 text-white text-xs font-medium">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    Inspect
                  </span>
                </button>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-[#526074]">{proj.category}</p>
                  <h3 className="mt-1 text-sm font-bold text-[#092D62] leading-snug line-clamp-2">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#526074] line-clamp-2 flex-1">{proj.department}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: ORIGINAL CERTIFICATIONS */}
      <section className="py-16 lg:py-20 bg-[#F4F6F9] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#164E91] tracking-wide mb-2">
                Quality, Environmental, Medical & Safety Compliance
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#092D62] tracking-tight">
                Certifications & Recognitions
              </h2>
            </div>
            <Link
              to="/certifications"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
            >
              View All 11 Certificates & Original Scans
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <Link
                key={cert.id}
                to="/certifications"
                className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col items-center text-center hover:border-[#164E91]/50 hover:shadow-sm transition-all"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center mb-3">
                  <SmartImage
                    src={cert.sealImage}
                    alt={`${cert.title} — ${cert.subtitle}`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-xs font-bold text-[#092D62]">{cert.title}</div>
                <div className="text-[11px] text-[#526074] mt-0.5 line-clamp-2">{cert.subtitle}</div>
              </Link>
            ))}
            <Link
              to="/certifications"
              className="bg-[#092D62] text-white border border-[#092D62] rounded-lg p-4 flex flex-col items-center justify-center text-center hover:bg-[#164E91] transition-colors"
            >
              <Award className="w-9 h-9 text-[#86EFAC] mb-2" aria-hidden="true" />
              <div className="text-xs font-bold">NSIC & Full Scans</div>
              <div className="text-[11px] text-white/80 mt-1">View Original Certificates →</div>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9: CONTACT CTA */}
      <section className="py-16 lg:py-20 bg-[#092D62] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Looking for Reliable Manufacturing & Supply Solutions?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
            Partner with Mansa Enterprises for institutional furniture (TEXON), medical & surgical equipment,
            agricultural tools, hospitality supplies, IT & solar projects, and turnkey government procurement.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-white text-[#092D62] text-sm font-bold hover:bg-[#F4F6F9] transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#168B58] text-white text-sm font-semibold hover:bg-[#13794c] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <LightboxModal
        items={projectLightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
