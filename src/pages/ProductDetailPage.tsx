import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ZoomIn,
  Info,
  Image as ImageIcon,
  Sparkles,
  Pencil,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { findProduct, getRelatedProducts } from '../utils/catalogLogic';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { ProductCard } from '../components/ProductCard';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';

export function ProductDetailPage() {
  const { sectorSlug = '', subcategorySlug = '', productSlug = '' } = useParams();
  const { sectors, refreshCatalog } = useCatalog();
  const { isAdmin, openModal, adminFetch, notify } = useAdminAuth();
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [togglingPublish, setTogglingPublish] = useState(false);

  useEffect(() => {
    setActivePhotoIdx(0);
    setLightboxOpen(false);
  }, [sectorSlug, subcategorySlug, productSlug]);

  const found = findProduct(sectors, sectorSlug, subcategorySlug, productSlug);

  const jsonLd = useMemo(() => {
    if (!found) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: found.product.name,
      description: found.product.description,
      category: `${found.sector.name} > ${found.subcategory.name}`,
      brand: {
        '@type': 'Brand',
        name: found.product.brandNote || COMPANY.displayName,
      },
      manufacturer: {
        '@type': 'Organization',
        name: COMPANY.displayName,
      },
      ...(found.product.imageVerified && found.product.image ? { image: found.product.image } : {}),
    };
  }, [found]);

  useDocumentMeta({
    title: found
      ? `${found.product.name} – ${found.subcategory.name} | Mansa Enterprises`
      : 'Product Not Found – Mansa Enterprises',
    description: found
      ? `${found.product.shortDescription} Contact Mansa Enterprises (+91 92962 40972) for specifications and institutional pricing.`
      : 'Institutional product details from Mansa Enterprises.',
    jsonLd,
  });

  if (!found) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#092D62]">Product Not Found</h1>
        <p className="mt-2 text-sm text-[#526074]">
          The requested product item could not be found in our catalogue.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold"
        >
          Return to Product Catalogue
        </Link>
      </div>
    );
  }

  const { sector, subcategory, product } = found;
  const hasVerifiedPhoto = Boolean(product.imageVerified && product.image);
  const isPublished = product.published !== false;
  const gallery = hasVerifiedPhoto
    ? product.gallery.length > 0
      ? product.gallery
      : [product.image]
    : [];
  const currentImg = gallery[activePhotoIdx] || (hasVerifiedPhoto ? product.image : '');
  const related = getRelatedProducts(sectors, sector.slug, subcategory.slug, product.slug, 4);

  const quoteUrl = `/request-quote?sector=${encodeURIComponent(sector.name)}&category=${encodeURIComponent(
    subcategory.name
  )}&product=${encodeURIComponent(product.name)}`;

  const whatsappUrl = `${COMPANY.whatsappHref}?text=${encodeURIComponent(
    `Hello Mansa Enterprises, I would like specifications and pricing for ${product.name} (${subcategory.name} - ${sector.name}).`
  )}`;

  const lightboxItems: LightboxItem[] = gallery.map((src) => ({
    src,
    title: product.name,
    subtitle: `${sector.name} · ${subcategory.name} · ${product.imageSource}`,
  }));

  const handleTogglePublish = async () => {
    setTogglingPublish(true);
    try {
      const nextPublished = !isPublished;
      const res = await adminFetch(
        `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
          product.subcategorySlug
        )}/${encodeURIComponent(product.slug)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ published: nextPublished }),
        }
      );
      if (res.ok) {
        await refreshCatalog();
        notify('ok', nextPublished ? `Published "${product.name}".` : `Unpublished "${product.name}".`);
      }
    } finally {
      setTogglingPublish(false);
    }
  };

  return (
    <div className="bg-[#F4F6F9] py-8 lg:py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Our Sectors', to: '/sectors' },
            { label: sector.shortName, to: `/sectors/${sector.slug}` },
            { label: subcategory.name, to: `/sectors/${sector.slug}/${subcategory.slug}` },
            { label: product.name },
          ]}
        />

        {/* Contiguous Product Module */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Product Image & Gallery */}
          <div className="lg:col-span-6 min-w-0">
            <div
              className={`relative aspect-[4/3] border border-slate-200 rounded-lg p-6 overflow-hidden flex items-center justify-center ${
                hasVerifiedPhoto ? 'bg-white' : 'bg-[#F8FAFC]'
              }`}
            >
              <SmartImage
                src={currentImg}
                alt={`${product.name} — ${subcategory.name}`}
                fallbackLabel={product.name}
                categoryLabel={subcategory.name}
                pendingVerification={!hasVerifiedPhoto}
                className="w-full h-full object-contain"
                priority
              />
              {hasVerifiedPhoto && currentImg && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Zoom image of ${product.name}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#092D62]/90 text-white text-xs font-medium hover:bg-[#092D62]"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  Zoom
                </button>
              )}
            </div>

            {isAdmin && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      type: 'product-image',
                      product,
                      sectorName: sector.name,
                      subcategoryName: subcategory.name,
                      initialTab: 'upload',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-[#F8FAFC] text-xs font-semibold text-[#092D62] hover:bg-slate-100"
                >
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  Edit Image
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openModal({
                      type: 'product-image',
                      product,
                      sectorName: sector.name,
                      subcategoryName: subcategory.name,
                      initialTab: 'ai',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#164E91]/40 bg-[#F0F7FF] text-xs font-semibold text-[#164E91] hover:bg-[#E1F0FF]"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Generate Image with AI
                </button>
              </div>
            )}

            {gallery.length > 1 && (
              <div className="mt-3 flex items-center gap-3 overflow-x-auto pb-1">
                {gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActivePhotoIdx(i)}
                    aria-label={`View gallery photo ${i + 1} for ${product.name}`}
                    className={`w-24 shrink-0 aspect-[4/3] rounded border p-1.5 bg-white overflow-hidden transition-colors ${
                      activePhotoIdx === i ? 'border-[#092D62] ring-2 ring-[#092D62]/20' : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <SmartImage
                      src={img}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Information & Enquiry Actions */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm text-[#526074]">
                <Link to={`/sectors/${sector.slug}`} className="hover:text-[#092D62]">
                  {sector.name}
                </Link>{' '}
                / {subcategory.name}
              </p>

              <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#092D62] tracking-tight break-words">
                {product.name}
              </h1>

              {isAdmin && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openModal({
                        type: 'product-editor',
                        mode: 'edit',
                        product,
                        sectorName: sector.name,
                        subcategoryName: subcategory.name,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-[#F8FAFC] text-xs font-semibold text-[#092D62] hover:bg-slate-100"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    Edit Product & Description
                  </button>
                  <button
                    type="button"
                    disabled={togglingPublish}
                    onClick={() => void handleTogglePublish()}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors ${
                      isPublished
                        ? 'border-[#168B58]/30 bg-[#E8F6EF] text-[#0F5C3A] hover:bg-[#d7f0e3]'
                        : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    {isPublished ? (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        Published (Click to Unpublish)
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        Unpublished (Click to Publish)
                      </>
                    )}
                  </button>
                </div>
              )}

              {product.brandNote && (
                <p className="mt-2 text-sm font-semibold text-[#168B58]">
                  Brand: {product.brandNote} (GeM Registered Furniture Line)
                </p>
              )}

              <p className="mt-4 text-sm sm:text-base text-[#202938]/90 leading-relaxed">
                {product.description}
              </p>

              {product.features && product.features.length > 0 && (
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-[#092D62] mb-2">Key Features</h2>
                  <ul className="space-y-1.5 text-sm text-[#202938]">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#168B58] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Specifications & Pricing Policy Box */}
              <div className="mt-6 rounded-lg bg-[#F4F6F9] border border-slate-200 p-5">
                <h2 className="text-sm font-bold text-[#092D62] mb-3">
                  Specifications & Institutional Supply Details
                </h2>
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#526074] shrink-0">Supplier</dt>
                    <dd className="font-medium text-[#202938] text-right">{COMPANY.displayName} (Est. 1987)</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#526074] shrink-0">Business Sector</dt>
                    <dd className="font-medium text-[#202938] text-right">{sector.name}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#526074] shrink-0">Product Category</dt>
                    <dd className="font-medium text-[#202938] text-right">{subcategory.name}</dd>
                  </div>
                  {product.specifications?.map((spec, idx) => (
                    <div key={`${spec.label}-${idx}`} className="py-2 flex justify-between gap-4">
                      <dt className="text-[#526074] shrink-0">{spec.label}</dt>
                      <dd className="font-medium text-[#202938] text-right">{spec.value}</dd>
                    </div>
                  ))}
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#526074] shrink-0">Image Verification</dt>
                    <dd className={`font-medium text-right ${hasVerifiedPhoto ? 'text-[#168B58]' : 'text-[#526074]'}`}>
                      {hasVerifiedPhoto ? `Verified (${product.imageSource})` : product.imageSource}
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#526074] shrink-0">Procurement Mode</dt>
                    <dd className="font-medium text-[#202938] text-right">
                      Direct Institutional, Bulk Order & Tender Supply
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 pt-3 border-t border-slate-200 flex items-start gap-2 text-xs sm:text-sm text-[#092D62] font-medium">
                  <Info className="w-4 h-4 text-[#164E91] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {hasVerifiedPhoto
                      ? 'Contact us for technical specifications, compliance documents, and institutional pricing.'
                      : 'Contact us for verified product photographs, technical specifications, and institutional pricing.'}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 pt-6 border-t border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to={quoteUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#092D62] text-white text-sm font-bold hover:bg-[#164E91] transition-colors"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#168B58] text-white text-sm font-bold hover:bg-[#127348] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
              <a
                href={COMPANY.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 text-sm font-semibold text-[#092D62] hover:bg-[#F4F6F9] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#168B58]" aria-hidden="true" />
                Call Sales Desk: {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-[#092D62]">
                Related Products in {sector.shortName}
              </h2>
              <Link
                to={`/sectors/${sector.slug}/${subcategory.slug}`}
                className="text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap"
              >
                View Category →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {related.map((entry) => (
                <ProductCard
                  key={entry.product.productId}
                  product={entry.product}
                  sectorName={entry.sectorName}
                  subcategoryName={entry.subcategoryName}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxOpen ? activePhotoIdx : null}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(next) => setActivePhotoIdx(next)}
      />
    </div>
  );
}
