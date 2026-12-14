import type { Sector, Subcategory, ProductItem, ProductSpecification } from '../data/sectorsPart1.ts';

export interface CatalogOverridesState {
  customSectors: Sector[];
  deletedSectors: string[];
  sectorOverrides: Record<
    string,
    Partial<Pick<Sector, 'name' | 'shortName' | 'tagline' | 'description' | 'heroImage' | 'boardImage' | 'brandHighlight'>>
  >;
  customSubcategories: Subcategory[];
  deletedSubcategories: string[];
  subcategoryOverrides: Record<string, Partial<Pick<Subcategory, 'name' | 'description' | 'image'>>>;
  customProducts: ProductItem[];
  deletedProducts: string[];
  productOverrides: Record<
    string,
    Partial<
      Pick<
        ProductItem,
        | 'name'
        | 'shortDescription'
        | 'description'
        | 'image'
        | 'imageSource'
        | 'imageVerified'
        | 'gallery'
        | 'brandNote'
        | 'specifications'
        | 'features'
        | 'published'
      >
    >
  >;
}

export function normalizeSpecifications(input: unknown): ProductSpecification[] {
  if (!Array.isArray(input)) return [];
  const clean: ProductSpecification[] = [];
  for (const row of input) {
    if (!row || typeof row !== 'object') continue;
    const label = String((row as { label?: unknown }).label || '').trim().slice(0, 80);
    const value = String((row as { value?: unknown }).value || '').trim().slice(0, 220);
    if (label && value) {
      clean.push({ label, value });
    }
    if (clean.length >= 25) break;
  }
  return clean;
}

export function normalizeFeatures(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const clean: string[] = [];
  for (const item of input) {
    const text = String(item || '').trim().slice(0, 220);
    if (text) clean.push(text);
    if (clean.length >= 25) break;
  }
  return clean;
}

/**
 * Pure, deterministic catalog merger supporting custom sectors, categories, products,
 * field overrides, deletions, and public vs. admin publish visibility.
 */
export function mergeCatalogData(
  baseSectors: Sector[],
  state: CatalogOverridesState,
  includeUnpublished: boolean
): Sector[] {
  const deletedSectorSet = new Set(state.deletedSectors || []);
  const deletedSubSet = new Set(state.deletedSubcategories || []);
  const deletedProdSet = new Set(state.deletedProducts || []);

  const allBaseAndCustomSectors: Sector[] = [...baseSectors, ...(state.customSectors || [])].filter(
    (sector) => !deletedSectorSet.has(sector.slug)
  );

  return allBaseAndCustomSectors.map((baseSector) => {
    const sOverride = state.sectorOverrides?.[baseSector.slug] || {};
    const extraSubs = (state.customSubcategories || []).filter((sub) => sub.sectorSlug === baseSector.slug);

    const seenSubSlugs = new Set<string>();
    const combinedSubs: Subcategory[] = [];
    for (const sub of [...baseSector.subcategories, ...extraSubs]) {
      const subKey = `${baseSector.slug}/${sub.slug}`;
      if (deletedSubSet.has(subKey) || seenSubSlugs.has(sub.slug)) continue;
      seenSubSlugs.add(sub.slug);
      combinedSubs.push(sub);
    }

    const mergedSubs = combinedSubs.map((sub) => {
      const subKey = `${baseSector.slug}/${sub.slug}`;
      const subOverride = state.subcategoryOverrides?.[subKey] || {};
      const extraProducts = (state.customProducts || []).filter(
        (p) => p.sectorSlug === baseSector.slug && p.subcategorySlug === sub.slug
      );

      const seenProdSlugs = new Set<string>();
      const mergedProducts: ProductItem[] = [];
      for (const prod of [...sub.products, ...extraProducts]) {
        const prodKey = `${baseSector.slug}/${sub.slug}/${prod.slug}`;
        if (deletedProdSet.has(prodKey) || seenProdSlugs.has(prod.slug)) continue;
        seenProdSlugs.add(prod.slug);

        const pOverride = state.productOverrides?.[prodKey];
        const finalProd: ProductItem = pOverride ? { ...prod, ...pOverride } : { ...prod };
        const isPublished = finalProd.published !== false;
        if (!includeUnpublished && !isPublished) continue;

        mergedProducts.push({
          ...finalProd,
          published: isPublished,
        });
      }

      return {
        ...sub,
        ...subOverride,
        products: mergedProducts,
      };
    });

    return {
      ...baseSector,
      ...sOverride,
      subcategories: mergedSubs,
    };
  });
}

/**
 * Constructs a precision studio product-photography prompt for OpenAI image generation
 * so the resulting photograph accurately depicts the exact B2B/institutional product.
 */
export function buildProductImagePrompt(params: {
  productName: string;
  sectorName?: string;
  subcategoryName?: string;
  customPrompt?: string;
}): string {
  const productName = params.productName.trim().slice(0, 140);
  const sectorName = (params.sectorName || '').trim().slice(0, 100);
  const subcategoryName = (params.subcategoryName || '').trim().slice(0, 100);
  const customPrompt = (params.customPrompt || '').trim().slice(0, 500);

  const subject = customPrompt || productName;
  const contextParts = [
    subcategoryName ? `Category: ${subcategoryName}.` : '',
    sectorName ? `Industry sector: ${sectorName}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return [
    `Professional commercial B2B catalogue studio photograph of: ${subject}.`,
    contextParts,
    'Exact real-world physical product centered cleanly in frame, isolated on a clean pure white seamless studio background.',
    'Crisp natural studio lighting, sharp focus, accurate proportions and authentic materials, full product visible with generous white margins and nothing cropped.',
    'No text, no watermarks, no logos, no unrelated objects, no collage, no illustration or cartoon style.',
  ]
    .filter(Boolean)
    .join(' ');
}
