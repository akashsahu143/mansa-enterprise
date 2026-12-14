import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Image as ImageIcon, Sparkles, Pencil, EyeOff } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { useAdminAuth } from '../context/AdminAuthContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: ProductItem;
  sectorName: string;
  subcategoryName: string;
}

export function ProductCard({ product, sectorName, subcategoryName }: ProductCardProps) {
  const { isAdmin, openModal } = useAdminAuth();

  const detailUrl = `/products/${product.sectorSlug}/${product.subcategorySlug}/${product.slug}`;
  const quoteUrl = `/request-quote?sector=${encodeURIComponent(sectorName)}&category=${encodeURIComponent(
    subcategoryName
  )}&product=${encodeURIComponent(product.name)}`;

  const hasVerifiedPhoto = Boolean(product.imageVerified && product.image);
  const isUnpublished = product.published === false;

  return (
    <article
      data-product-id={product.productId}
      data-image-verified={hasVerifiedPhoto ? 'true' : 'false'}
      className="group h-full min-w-0 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#164E91]/40 hover:shadow-md"
    >
      <Link
        to={detailUrl}
        aria-label={`View details for ${product.name}`}
        className={`aspect-[4/3] w-full border-b border-slate-100 p-4 overflow-hidden flex items-center justify-center ${
          hasVerifiedPhoto ? 'bg-white' : 'bg-[#F8FAFC]'
        }`}
      >
        <SmartImage
          src={hasVerifiedPhoto ? product.image : ''}
          alt={`${product.name} — ${subcategoryName} by Mansa Enterprises`}
          fallbackLabel={product.name}
          categoryLabel={subcategoryName}
          pendingVerification={!hasVerifiedPhoto}
          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col min-w-0">
        <p className="text-xs text-[#526074] truncate">
          {subcategoryName}
          {product.brandNote ? ' · TEXON' : ''}
        </p>

        <h3 className="mt-1.5 text-base font-bold text-[#092D62] leading-snug group-hover:text-[#164E91] transition-colors line-clamp-2 min-h-[2.75rem]">
          <Link to={detailUrl} className="focus-visible:outline-none focus-visible:underline">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-[#526074] leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-medium">
          <div className="flex items-center gap-1.5 min-w-0">
            {hasVerifiedPhoto ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#168B58] shrink-0" aria-hidden="true" />
                <span className="text-[#168B58] truncate">Verified Catalogue Photo</span>
              </>
            ) : (
              <>
                <Clock className="w-3.5 h-3.5 text-[#526074] shrink-0" aria-hidden="true" />
                <span className="text-[#526074] truncate">Photo Pending Verification</span>
              </>
            )}
          </div>
          {isAdmin && isUnpublished && (
            <span className="inline-flex items-center gap-1 text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded shrink-0">
              <EyeOff className="w-3 h-3" aria-hidden="true" />
              Unpublished
            </span>
          )}
        </div>

        <div className="mt-3.5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <Link
            to={detailUrl}
            className="inline-flex items-center gap-1 py-1 text-xs sm:text-sm font-semibold text-[#164E91] hover:text-[#092D62] whitespace-nowrap shrink-0"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to={quoteUrl}
            className="px-3.5 py-2 rounded bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] transition-colors whitespace-nowrap shrink-0"
          >
            Request Quote
          </Link>
        </div>
      </div>

      {isAdmin && (
        <div className="px-3.5 py-2 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-1.5">
          <button
            type="button"
            onClick={() =>
              openModal({
                type: 'product-image',
                product,
                sectorName,
                subcategoryName,
                initialTab: 'upload',
              })
            }
            aria-label={`Edit image for ${product.name}`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold text-[#092D62] hover:bg-slate-100 transition-colors"
          >
            <ImageIcon className="w-3 h-3" aria-hidden="true" />
            Edit Image
          </button>
          <button
            type="button"
            onClick={() =>
              openModal({
                type: 'product-image',
                product,
                sectorName,
                subcategoryName,
                initialTab: 'ai',
              })
            }
            aria-label={`Generate image with AI for ${product.name}`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#164E91]/30 bg-white text-[11px] font-semibold text-[#164E91] hover:bg-[#F0F7FF] transition-colors"
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            Generate with AI
          </button>
          <button
            type="button"
            onClick={() =>
              openModal({
                type: 'product-editor',
                mode: 'edit',
                product,
                sectorName,
                subcategoryName,
              })
            }
            aria-label={`Edit product ${product.name}`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold text-[#202938] hover:bg-slate-100 transition-colors"
          >
            <Pencil className="w-3 h-3" aria-hidden="true" />
            Edit
          </button>
        </div>
      )}
    </article>
  );
}
