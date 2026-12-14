import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SECTORS, type Sector, type Subcategory, type ProductItem } from '../src/data/catalog.ts';
import { mergeCatalogData, type CatalogOverridesState } from '../src/utils/catalogHelpers.ts';

export type EnquiryStatus = 'new' | 'in_review' | 'quoted' | 'closed';

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  type: 'quote' | 'contact';
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BannerConfig {
  headline: string;
  supportingText: string;
  announcement: string;
}

export interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

export interface StoreData extends CatalogOverridesState {
  adminCredential: AdminCredential | null;
  enquiries: EnquiryRecord[];
  banner: BannerConfig;
}

function resolveWritableDataDir(): string {
  const candidates = [
    process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : null,
    path.resolve(process.cwd(), 'server/data'),
    path.resolve(process.cwd(), 'runtime-data'),
  ].filter((p): p is string => Boolean(p));

  for (const dir of candidates) {
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // Try next writable location
    }
  }

  const fallback = path.resolve(os.tmpdir(), 'mansa-enterprises-data');
  if (!fs.existsSync(fallback)) {
    fs.mkdirSync(fallback, { recursive: true });
  }
  return fallback;
}

export const DATA_DIR = resolveWritableDataDir();
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');
const LEGACY_RUNTIME_STORE_PATH = path.resolve(process.cwd(), 'runtime-data', 'store.json');

const DEFAULT_STORE: StoreData = {
  adminCredential: null,
  enquiries: [],
  customSectors: [],
  deletedSectors: [],
  sectorOverrides: {},
  customSubcategories: [],
  deletedSubcategories: [],
  subcategoryOverrides: {},
  customProducts: [],
  deletedProducts: [],
  productOverrides: {},
  banner: {
    headline: 'INTEGRATED MANUFACTURING & SUPPLY SOLUTIONS',
    supportingText: 'Delivering Quality Products, Reliable Supply and Complete Project Solutions Since 1987.',
    announcement: 'ISO 9001:2015 Certified · GeM Registered Supplier (Brand: TEXON) · Serving Institutions Since 1987',
  },
};

function ensureDataDir(): void {
  if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid store path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readStore(): StoreData {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    if (STORE_PATH !== LEGACY_RUNTIME_STORE_PATH && fs.existsSync(LEGACY_RUNTIME_STORE_PATH)) {
      try {
        const legacyRaw = fs.readFileSync(LEGACY_RUNTIME_STORE_PATH, 'utf8');
        JSON.parse(legacyRaw);
        fs.writeFileSync(STORE_PATH, legacyRaw, 'utf8');
      } catch {
        fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
        return structuredClone(DEFAULT_STORE);
      }
    } else {
      fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
      return structuredClone(DEFAULT_STORE);
    }
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      ...structuredClone(DEFAULT_STORE),
      ...parsed,
      customSectors: Array.isArray(parsed.customSectors) ? parsed.customSectors : [],
      deletedSectors: Array.isArray(parsed.deletedSectors) ? parsed.deletedSectors : [],
      sectorOverrides: parsed.sectorOverrides || {},
      customSubcategories: Array.isArray(parsed.customSubcategories) ? parsed.customSubcategories : [],
      deletedSubcategories: Array.isArray(parsed.deletedSubcategories) ? parsed.deletedSubcategories : [],
      subcategoryOverrides: parsed.subcategoryOverrides || {},
      customProducts: Array.isArray(parsed.customProducts) ? parsed.customProducts : [],
      deletedProducts: Array.isArray(parsed.deletedProducts) ? parsed.deletedProducts : [],
      productOverrides: parsed.productOverrides || {},
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      banner: { ...DEFAULT_STORE.banner, ...(parsed.banner || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function writeStore(data: StoreData): void {
  ensureDataDir();
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

export function getMergedCatalog(includeUnpublished = false): { sectors: Sector[]; banner: BannerConfig } {
  const store = readStore();
  const sectors = mergeCatalogData(SECTORS, store, includeUnpublished);
  return { sectors, banner: store.banner };
}

export type { Sector, Subcategory, ProductItem };
