import type { Sector, Subcategory, ProductItem } from '../data/catalog.ts';

export interface ProductSearchResult {
  product: ProductItem;
  sectorName: string;
  subcategoryName: string;
}

export function findSector(sectors: Sector[], sectorSlug: string): Sector | undefined {
  return sectors.find((s) => s.slug === sectorSlug);
}

export function findSubcategory(
  sectors: Sector[],
  sectorSlug: string,
  subcategorySlug: string
): { sector: Sector; subcategory: Subcategory } | undefined {
  const sector = findSector(sectors, sectorSlug);
  if (!sector) return undefined;
  const subcategory = sector.subcategories.find((sub) => sub.slug === subcategorySlug);
  if (!subcategory) return undefined;
  return { sector, subcategory };
}

export function findProduct(
  sectors: Sector[],
  sectorSlug: string,
  subcategorySlug: string,
  productSlug: string
): { sector: Sector; subcategory: Subcategory; product: ProductItem } | undefined {
  const found = findSubcategory(sectors, sectorSlug, subcategorySlug);
  if (!found) return undefined;
  const product = found.subcategory.products.find((p) => p.slug === productSlug);
  if (!product) return undefined;
  return { ...found, product };
}

export function filterProducts(
  sectors: Sector[],
  options: {
    query?: string;
    sectorSlug?: string;
    subcategorySlug?: string;
  }
): ProductSearchResult[] {
  const q = (options.query || '').trim().toLowerCase();
  const sectorFilter = options.sectorSlug && options.sectorSlug !== 'all' ? options.sectorSlug : '';
  const subFilter = options.subcategorySlug && options.subcategorySlug !== 'all' ? options.subcategorySlug : '';

  const results: ProductSearchResult[] = [];
  for (const sector of sectors) {
    if (sectorFilter && sector.slug !== sectorFilter) continue;
    for (const sub of sector.subcategories) {
      if (subFilter && sub.slug !== subFilter) continue;
      for (const product of sub.products) {
        if (q) {
          const hay = `${product.name} ${sub.name} ${sector.name} ${product.shortDescription}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        results.push({
          product,
          sectorName: sector.name,
          subcategoryName: sub.name,
        });
      }
    }
  }
  return results;
}

export function getRelatedProducts(
  sectors: Sector[],
  sectorSlug: string,
  subcategorySlug: string,
  excludeProductSlug: string,
  limit = 4
): ProductSearchResult[] {
  const found = findSubcategory(sectors, sectorSlug, subcategorySlug);
  if (!found) return [];

  const sameSub = found.subcategory.products
    .filter((p) => p.slug !== excludeProductSlug)
    .slice(0, limit)
    .map((product) => ({
      product,
      sectorName: found.sector.name,
      subcategoryName: found.subcategory.name,
    }));

  if (sameSub.length >= limit) return sameSub;

  const extra: ProductSearchResult[] = [];
  for (const sub of found.sector.subcategories) {
    if (sub.slug === subcategorySlug) continue;
    for (const product of sub.products) {
      extra.push({
        product,
        sectorName: found.sector.name,
        subcategoryName: sub.name,
      });
      if (sameSub.length + extra.length >= limit) return [...sameSub, ...extra];
    }
  }
  return [...sameSub, ...extra];
}

export interface QuoteFormInput {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  website?: string; // honeypot
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_RE = /^[0-9+\-\s()]{7,20}$/;

export function validateQuoteForm(input: QuoteFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!input.organization || input.organization.trim().length < 2) {
    errors.organization = 'Please enter your company, department, or institution name.';
  }
  if (!input.email || !EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneStr = (input.phone || '').trim();
  const digits = phoneStr.replace(/\D/g, '');
  if (!phoneStr || !PHONE_DIGITS_RE.test(phoneStr) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }
  if (!input.sector || input.sector.trim().length === 0) {
    errors.sector = 'Please select a business sector.';
  }
  if (!input.message || input.message.trim().length < 8) {
    errors.message = 'Please include brief requirement details (at least 8 characters).';
  }
  if (input.quantity && input.quantity.trim().length > 40) {
    errors.quantity = 'Quantity description is too long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function isSafeAssetUrl(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith('/images/') ||
    trimmed.startsWith('/certificates/') ||
    trimmed.startsWith('/logo/') ||
    trimmed.startsWith('/src/assets/')
  ) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
