import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Plus } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { filterProducts } from '../utils/catalogLogic';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';

const PAGE_SIZE = 24;

export function ProductsCataloguePage() {
  const { sectors } = useCatalog();
  const { isAdmin, openModal } = useAdminAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedSector, setSelectedSector] = useState(searchParams.get('sector') || 'all');
  const [selectedSubcategory, setSelectedSubcategory] = useState(searchParams.get('subcategory') || 'all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useDocumentMeta({
    title: 'Product Catalogue – Search 1,055+ Products | Mansa Enterprises',
    description:
      'Search and filter Mansa Enterprises complete 12-sector product catalogue across furniture, medical equipment, agriculture, rural development, sports, hospitality, IT & solar, kitchen, uniforms, office supplies, industrial engineering, and packaging.',
  });

  useEffect(() => {
    const urlQ = searchParams.get('q') || '';
    if (urlQ !== query) setQuery(urlQ);
  }, [searchParams]);

  const activeSectorObj = sectors.find((s) => s.slug === selectedSector);
  const subcategoryOptions = activeSectorObj ? activeSectorObj.subcategories : [];

  const results = useMemo(
    () =>
      filterProducts(sectors, {
        query,
        sectorSlug: selectedSector,
        subcategorySlug: selectedSubcategory,
      }),
    [sectors, query, selectedSector, selectedSubcategory]
  );

  const visibleResults = results.slice(0, visibleCount);

  const handleSectorChange = (val: string) => {
    setSelectedSector(val);
    setSelectedSubcategory('all');
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (val === 'all') next.delete('sector');
    else next.set('sector', val);
    next.delete('subcategory');
    setSearchParams(next, { replace: true });
  };

  const handleClear = () => {
    setQuery('');
    setSelectedSector('all');
    setSelectedSubcategory('all');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  const hasFilters = query.trim().length > 0 || selectedSector !== 'all' || selectedSubcategory !== 'all';

  return (
    <div>
      <section className="bg-[#092D62] text-white py-12 lg:py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Product Catalogue' }]} dark />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Complete Product Catalogue
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-white/80 max-w-2xl">
            Search across all {sectors.length} business sectors and{' '}
            {sectors.reduce((sum, s) => sum + s.subcategories.length, 0)} institutional product categories.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-[#F4F6F9]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Multi-Facet Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
              <div className="md:col-span-5 min-w-0">
                <label htmlFor="cat-search" className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Search Products, Categories or Keywords
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#526074] absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="cat-search"
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    placeholder="e.g., Student Desks, Autoclaves, Tractors, Solar Panels..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-slate-300 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
                  />
                </div>
              </div>

              <div className="md:col-span-3 min-w-0">
                <label htmlFor="cat-sector" className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Filter by Sector
                </label>
                <select
                  id="cat-sector"
                  value={selectedSector}
                  onChange={(e) => handleSectorChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-sm text-[#202938] focus:border-[#164E91] focus:outline-none"
                >
                  <option value="all">All {sectors.length} Business Sectors</option>
                  {sectors.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 min-w-0">
                <label htmlFor="cat-sub" className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Filter by Product Category
                </label>
                <select
                  id="cat-sub"
                  value={selectedSubcategory}
                  disabled={subcategoryOptions.length === 0}
                  onChange={(e) => {
                    setSelectedSubcategory(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-white text-sm text-[#202938] disabled:bg-slate-50 disabled:text-slate-400 focus:border-[#164E91] focus:outline-none"
                >
                  <option value="all">
                    {subcategoryOptions.length > 0 ? 'All Categories in Sector' : 'Select a Sector First'}
                  </option>
                  {subcategoryOptions.map((sub) => (
                    <option key={sub.slug} value={sub.slug}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1 min-w-0">
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="w-full inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-md border border-slate-300 text-xs font-semibold text-[#202938] hover:bg-[#F4F6F9]"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                ) : (
                  <div className="hidden md:flex items-center justify-center py-2.5 text-[#526074]">
                    <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-[#526074] tabular-nums">
              <span data-testid="catalog-count">
                Showing {visibleResults.length} of {results.length} matching products
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {selectedSector !== 'all' && activeSectorObj && (
                  <span>Active Sector: {activeSectorObj.name}</span>
                )}
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() =>
                      openModal({
                        type: 'product-editor',
                        mode: 'create',
                        defaultSectorSlug: selectedSector !== 'all' ? selectedSector : undefined,
                        defaultSubcategorySlug: selectedSubcategory !== 'all' ? selectedSubcategory : undefined,
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Product
                  </button>
                )}
              </div>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
              <h2 className="text-lg font-bold text-[#092D62]">No matching products found</h2>
              <p className="mt-2 text-sm text-[#526074]">
                Try a different keyword or reset the sector filter to browse all institutional supplies.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="mt-5 px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
                {visibleResults.map((entry) => (
                  <ProductCard
                    key={entry.product.productId}
                    product={entry.product}
                    sectorName={entry.sectorName}
                    subcategoryName={entry.subcategoryName}
                  />
                ))}
              </div>

              {visibleCount < results.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="px-6 py-3 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] transition-colors"
                  >
                    Load More Products ({results.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
