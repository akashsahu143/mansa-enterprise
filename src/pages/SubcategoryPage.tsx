import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pencil, Plus } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { findSubcategory } from '../utils/catalogLogic';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function SubcategoryPage() {
  const { sectorSlug = '', subcategorySlug = '' } = useParams();
  const { sectors } = useCatalog();
  const { isAdmin, openModal } = useAdminAuth();

  const found = findSubcategory(sectors, sectorSlug, subcategorySlug);

  useDocumentMeta({
    title: found
      ? `${found.subcategory.name} – ${found.sector.shortName} | Mansa Enterprises`
      : 'Category Not Found – Mansa Enterprises',
    description: found
      ? `${found.subcategory.description} Browse ${found.subcategory.products.length} products from Mansa Enterprises.`
      : 'Browse institutional product categories by Mansa Enterprises.',
  });

  if (!found) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#092D62]">Product Category Not Found</h1>
        <p className="mt-2 text-sm text-[#526074]">
          The requested product subcategory does not exist. Explore our complete catalogue below.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold"
        >
          Browse Product Catalogue
        </Link>
      </div>
    );
  }

  const { sector, subcategory } = found;
  const isMedical = sector.accentTheme === 'medical';

  return (
    <div>
      {/* Subcategory Banner */}
      <section className={`py-10 lg:py-14 text-white ${isMedical ? 'bg-[#0B4F8A]' : 'bg-[#092D62]'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Sectors', to: '/sectors' },
              { label: sector.shortName, to: `/sectors/${sector.slug}` },
              { label: subcategory.name },
            ]}
            dark
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs sm:text-sm text-white/75 mb-1.5 tabular-nums">
                {sector.name} · {subcategory.products.length} Products
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {subcategory.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                {subcategory.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={`/request-quote?sector=${encodeURIComponent(sector.name)}&category=${encodeURIComponent(
                    subcategory.name
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-[#092D62] text-sm font-bold hover:bg-[#F4F6F9] transition-colors"
                >
                  Request Bulk Quotation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/sectors/${sector.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  All {sector.shortName} Categories
                </Link>
                {isAdmin && (
                  <>
                    <button
                      type="button"
                      onClick={() => openModal({ type: 'subcategory-editor', mode: 'edit', sector, subcategory })}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-white/35 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit Category
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openModal({
                          type: 'product-editor',
                          mode: 'create',
                          defaultSectorSlug: sector.slug,
                          defaultSubcategorySlug: subcategory.slug,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#168B58] text-white text-xs font-semibold hover:bg-[#13794c] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Add Product
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-white rounded-lg p-3 shadow-md aspect-[4/3] flex items-center justify-center overflow-hidden">
                <SmartImage
                  src={subcategory.image}
                  alt={subcategory.name}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid + Sibling Category Navigation */}
      <section className={`py-12 lg:py-16 ${isMedical ? 'bg-[#F0F7FF]' : 'bg-[#F4F6F9]'}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sibling Subcategories Sidebar */}
            <aside className="order-2 lg:order-1 lg:col-span-3 min-w-0 bg-white border border-slate-200 rounded-lg p-4 sm:p-5">
              <h2 className="text-sm font-bold text-[#092D62] pb-3 mb-3 border-b border-slate-200">
                {sector.shortName} Categories
              </h2>
              <nav aria-label={`${sector.shortName} Subcategories`} className="space-y-1">
                {sector.subcategories.map((sc) => {
                  const active = sc.slug === subcategory.slug;
                  return (
                    <Link
                      key={sc.slug}
                      to={`/sectors/${sector.slug}/${sc.slug}`}
                      className={`block px-3 py-2 rounded-md text-xs sm:text-sm transition-colors ${
                        active
                          ? 'bg-[#092D62] text-white font-semibold'
                          : 'text-[#202938] hover:bg-[#F4F6F9] hover:text-[#164E91]'
                      }`}
                    >
                      {sc.name}
                    </Link>
                  );
                })}
              </nav>
            </aside>

            {/* Individual Product Cards */}
            <div className="order-1 lg:order-2 lg:col-span-9 min-w-0">
              {(() => {
                const verifiedCount = subcategory.products.filter((p) => p.imageVerified && p.image).length;
                const pendingCount = subcategory.products.length - verifiedCount;
                return (
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-6">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h2 className="text-xl font-bold text-[#092D62] tabular-nums">
                        Individual Products ({subcategory.products.length})
                      </h2>
                      <p className="text-xs text-[#526074] tabular-nums">
                        {verifiedCount > 0 && (
                          <span className="font-medium text-[#168B58]">
                            {verifiedCount} Verified {verifiedCount === 1 ? 'Photo' : 'Photos'}
                          </span>
                        )}
                        {verifiedCount > 0 && pendingCount > 0 && <span aria-hidden="true"> · </span>}
                        {pendingCount > 0 && (
                          <span>
                            {pendingCount} Pending Authentic Photo
                          </span>
                        )}
                      </p>
                    </div>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() =>
                          openModal({
                            type: 'product-editor',
                            mode: 'create',
                            defaultSectorSlug: sector.slug,
                            defaultSubcategorySlug: subcategory.slug,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        Add Product Here
                      </button>
                    )}
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
                {subcategory.products.map((prod) => (
                  <ProductCard
                    key={prod.productId}
                    product={prod}
                    sectorName={sector.name}
                    subcategoryName={subcategory.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
