import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ZoomIn, ShieldCheck, MessageCircle, Pencil, Plus } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { findSector } from '../utils/catalogLogic';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { LightboxModal } from '../components/LightboxModal';

export function SectorPage() {
  const { sectorSlug = '' } = useParams();
  const { sectors } = useCatalog();
  const { isAdmin, openModal } = useAdminAuth();
  const [boardZoomOpen, setBoardZoomOpen] = useState(false);

  const sector = findSector(sectors, sectorSlug);
  const isMedical = sector?.accentTheme === 'medical';

  useDocumentMeta({
    title: sector ? `${sector.name} – Mansa Enterprises` : 'Sector Not Found – Mansa Enterprises',
    description: sector
      ? `${sector.name} by Mansa Enterprises: ${sector.tagline}. Explore ${sector.subcategories.length} institutional product categories.`
      : 'Explore Mansa Enterprises business sectors and institutional product catalogues.',
  });

  if (!sector) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#092D62]">Business Sector Not Found</h1>
        <p className="mt-2 text-sm text-[#526074]">
          The requested sector could not be located. Please browse our twelve business sectors below.
        </p>
        <Link
          to="/sectors"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold"
        >
          View All Sectors
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Sector Hero Banner (Medical Blue theme for Sector 02, Corporate Navy for others) */}
      <section
        className={`py-12 lg:py-16 text-white ${
          isMedical
            ? 'bg-gradient-to-br from-[#0B4F8A] via-[#1262A8] to-[#093A68]'
            : 'bg-[#092D62]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Sectors', to: '/sectors' },
              { label: sector.name },
            ]}
            dark
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight">
                {sector.name}
              </h1>
              <p className="mt-4 text-base text-white/85 leading-relaxed max-w-2xl">
                {sector.description}
              </p>

              {sector.brandHighlight && (
                <div className="mt-5 p-4 rounded-md bg-white/10 border border-white/20 text-sm text-white">
                  <strong className="font-bold">TEXON Furniture Range: </strong>
                  {sector.brandHighlight}
                </div>
              )}

              {isMedical && (
                <div className="mt-5 flex items-start gap-2.5 p-4 rounded-md bg-white/10 border border-white/20 text-xs sm:text-sm text-white/95">
                  <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#86EFAC]" aria-hidden="true" />
                  <span>
                    Supported by ISO 13485:2016, ISO 9001:2015, GMP, CE, and RoHS compliance frameworks. Contact our
                    procurement team for verified technical datasheets and tender specifications.
                  </span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={`/request-quote?sector=${encodeURIComponent(sector.name)}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white text-[#092D62] text-sm font-bold hover:bg-[#F4F6F9] transition-colors"
                >
                  Request a Sector Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={`${COMPANY.whatsappHref}?text=${encodeURIComponent(
                    `Hello Mansa Enterprises, I would like a quote for ${sector.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#168B58] text-white text-sm font-semibold hover:bg-[#127348] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'sector-editor', mode: 'edit', sector })}
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-md border border-white/35 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
                  >
                    <Pencil className="w-4 h-4" aria-hidden="true" />
                    Edit Sector
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-lg p-4 shadow-lg">
                <div className="aspect-[4/3] bg-white rounded overflow-hidden">
                  <SmartImage
                    src={sector.heroImage}
                    alt={`${sector.name} showcase`}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-[#526074]">
                  <span>Official Category Visual — Mansa Enterprises</span>
                  <button
                    type="button"
                    onClick={() => setBoardZoomOpen(true)}
                    className="inline-flex items-center gap-1 font-semibold text-[#164E91] hover:text-[#092D62]"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    View Full Range Chart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subcategories Grid */}
      <section className={`py-14 lg:py-18 ${isMedical ? 'bg-[#F0F7FF]' : 'bg-[#F4F6F9]'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#092D62]">
                Product Categories in {sector.shortName}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#526074]">
                Select any category below to view individual product photographs, details, and quotation options.
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() => openModal({ type: 'subcategory-editor', mode: 'create', defaultSectorSlug: sector.slug })}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#092D62] text-white text-xs sm:text-sm font-semibold hover:bg-[#164E91] transition-colors shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Add Category
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {sector.subcategories.map((sub) => (
              <article
                key={sub.slug}
                className="group h-full min-w-0 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164E91]/50 hover:shadow-md"
              >
                <Link
                  to={`/sectors/${sector.slug}/${sub.slug}`}
                  className="aspect-[4/3] w-full bg-white border-b border-slate-100 p-4 overflow-hidden flex items-center justify-center"
                >
                  <SmartImage
                    src={sub.image}
                    alt={`${sub.name} — ${sector.name}`}
                    fallbackLabel={sub.name}
                    className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-5 sm:p-6 flex-1 flex flex-col min-w-0">
                  <h3 className="text-lg font-bold text-[#092D62] group-hover:text-[#164E91] transition-colors">
                    <Link to={`/sectors/${sector.slug}/${sub.slug}`}>{sub.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#526074] leading-relaxed">{sub.description}</p>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-[#202938]/80 flex-1">
                    <span className="font-semibold text-[#092D62]">Includes: </span>
                    {sub.products
                      .slice(0, 5)
                      .map((p) => p.name)
                      .join(', ')}
                    {sub.products.length > 5 ? ` +${sub.products.length - 5} more` : ''}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Link
                      to={`/sectors/${sector.slug}/${sub.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
                    >
                      Explore Products
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/request-quote?sector=${encodeURIComponent(sector.name)}&category=${encodeURIComponent(
                        sub.name
                      )}`}
                      className="px-3.5 py-2 rounded bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] transition-colors whitespace-nowrap shrink-0"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
                {isAdmin && (
                  <div className="px-4 py-2 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => openModal({ type: 'subcategory-editor', mode: 'edit', sector, subcategory: sub })}
                      aria-label={`Edit category ${sub.name}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold text-[#092D62] hover:bg-slate-100"
                    >
                      <Pencil className="w-3 h-3" aria-hidden="true" />
                      Edit Category
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openModal({
                          type: 'product-editor',
                          mode: 'create',
                          defaultSectorSlug: sector.slug,
                          defaultSubcategorySlug: sub.slug,
                        })
                      }
                      aria-label={`Add product to ${sub.name}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#168B58]/30 bg-white text-[11px] font-semibold text-[#168B58] hover:bg-[#E8F6EF]"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                      Add Product
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={[
          {
            src: sector.boardImage,
            title: `${sector.name} — Official Product Range Chart`,
            subtitle: 'Extracted from the Official Mansa Enterprises Company Profile',
          },
        ]}
        activeIndex={boardZoomOpen ? 0 : null}
        onClose={() => setBoardZoomOpen(false)}
      />
    </div>
  );
}
