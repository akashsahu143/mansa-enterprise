import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SECTORS, ALL_SUBCATEGORIES, ALL_PRODUCTS } from '../data/catalog.ts';
import { auditCatalogImageUniqueness } from '../data/imageRegistry.ts';
import { COMPANY } from '../data/company.ts';
import { CERTIFICATIONS } from '../data/certifications.ts';
import { PROJECTS } from '../data/projects.ts';
import {
  findSector,
  findSubcategory,
  findProduct,
  filterProducts,
  getRelatedProducts,
  validateQuoteForm,
  isSafeAssetUrl,
} from './catalogLogic.ts';
import {
  mergeCatalogData,
  normalizeSpecifications,
  normalizeFeatures,
  buildProductImagePrompt,
} from './catalogHelpers.ts';
import { getCatalogPackImageByUrl } from '../../server/catalogImagePack.ts';

function resolveLocalAssetPath(urlPath: string): string {
  if (urlPath.startsWith('/src/assets/')) {
    return path.resolve(process.cwd(), urlPath.slice(1));
  }
  return path.resolve(process.cwd(), 'public', urlPath.replace(/^\//, ''));
}

function readLocalAssetBuffer(urlPath: string): Buffer | null {
  const packed = getCatalogPackImageByUrl(urlPath);
  if (packed) return packed.buffer;
  const fullPath = resolveLocalAssetPath(urlPath);
  if (fs.existsSync(fullPath)) {
    return fs.readFileSync(fullPath);
  }
  return null;
}

test('catalog contains all 12 sectors in required order with exact slugs and 136 subcategories', () => {
  assert.equal(SECTORS.length, 12);
  assert.deepEqual(
    SECTORS.map((s) => s.slug),
    [
      'furniture',
      'hospital-medical-surgical',
      'agriculture',
      'rural-development',
      'sports-physical-education',
      'hotel-hospitality',
      'it-electrical-solar',
      'kitchen-utensils',
      'uniform-solutions',
      'office-supplies-stationery-printing',
      'industrial-engineering-utility',
      'packaging-warehousing-material-handling',
    ]
  );

  // Verify exact subcategory counts: 8 + 14 + 12 + 10 + 12 + 12 + 12 + 12 + 8 + 12 + 12 + 12 = 136
  const expectedCounts = [8, 14, 12, 10, 12, 12, 12, 12, 8, 12, 12, 12];
  assert.deepEqual(
    SECTORS.map((s) => s.subcategories.length),
    expectedCounts
  );
  assert.equal(ALL_SUBCATEGORIES.length, 136);
  assert.ok(ALL_PRODUCTS.length > 900, `Expected 900+ products, got ${ALL_PRODUCTS.length}`);
});

test('strict image accuracy audit guarantees zero duplicate sector heroes, zero duplicate subcategory banners, zero duplicate verified product photos globally, and zero unverified fallback images', () => {
  const audit = auditCatalogImageUniqueness(SECTORS);
  assert.deepEqual(audit.duplicateSectorHeroes, []);
  assert.deepEqual(audit.duplicateSubcategoryImages, []);
  assert.deepEqual(audit.heroSubcategoryCollisions, []);
  assert.deepEqual(audit.duplicateVerifiedProductImages, []);
  assert.deepEqual(audit.unverifiedWithImage, []);
  assert.deepEqual(audit.verifiedWithoutImage, []);
  assert.equal(audit.totalUniqueSectorHeroes, 12);
  assert.equal(audit.totalUniqueSubcategoryImages, 136);
  assert.equal(audit.verifiedProductCount + audit.pendingVerificationCount, ALL_PRODUCTS.length);
  assert.equal(audit.verifiedProductCount, ALL_PRODUCTS.length);
  assert.equal(audit.pendingVerificationCount, 0);

  // Verify every sector hero and subcategory image exists on disk with unique SHA-256 hashes
  const seenHeroSubHashes = new Map<string, string>();
  const checkUniqueHeroOrSubFile = (label: string, urlPath: string) => {
    assert.equal(isSafeAssetUrl(urlPath), true, `Unsafe URL for ${label}: ${urlPath}`);
    const fullPath = resolveLocalAssetPath(urlPath);
    assert.equal(fs.existsSync(fullPath), true, `Missing image file for ${label}: ${fullPath}`);
    const buf = fs.readFileSync(fullPath);
    assert.ok(buf.length > 1000, `Image file too small for ${label}: ${fullPath}`);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    const existing = seenHeroSubHashes.get(hash);
    assert.equal(
      existing,
      undefined,
      `Duplicate file content hash between ${label} (${urlPath}) and ${existing}`
    );
    seenHeroSubHashes.set(hash, `${label} (${urlPath})`);
  };

  // Verify every verified product photo exists on disk, is > 1KB, and has a globally unique SHA-256 hash
  const seenVerifiedProdHashes = new Map<string, string>();
  for (const sector of SECTORS) {
    checkUniqueHeroOrSubFile(`sector:${sector.slug}`, sector.heroImage);
    const boardPath = resolveLocalAssetPath(sector.boardImage);
    assert.equal(fs.existsSync(boardPath), true, `Missing board image for ${sector.slug}: ${boardPath}`);

    for (const sub of sector.subcategories) {
      checkUniqueHeroOrSubFile(`sub:${sector.slug}/${sub.slug}`, sub.image);
      for (const prod of sub.products) {
        assert.equal(prod.productId, `${sector.slug}/${sub.slug}/${prod.slug}`);
        assert.equal(prod.sectorId, sector.slug);
        assert.equal(prod.categoryId, sub.slug);
        assert.ok(prod.imageSource.length > 0);

        if (prod.imageVerified) {
          assert.equal(isSafeAssetUrl(prod.image), true, `Unsafe verified product URL for ${prod.productId}`);
          assert.equal(
            prod.image.includes('studio-'),
            false,
            `AI studio sheet image forbidden on verified product ${prod.productId}: ${prod.image}`
          );
          const buf = readLocalAssetBuffer(prod.image);
          assert.ok(
            buf !== null,
            `Missing verified product image for ${prod.productId}: ${prod.image}`
          );
          assert.ok(buf.length > 1000, `Verified product image too small for ${prod.productId}`);
          const hash = crypto.createHash('sha256').update(buf).digest('hex');
          const existing = seenVerifiedProdHashes.get(hash);
          assert.equal(
            existing,
            undefined,
            `Duplicate verified product photo hash between ${prod.productId} and ${existing}`
          );
          seenVerifiedProdHashes.set(hash, prod.productId);
        } else {
          assert.equal(prod.image, '', `Unverified product ${prod.productId} must not carry a fallback image`);
          assert.deepEqual(prod.gallery, []);
        }
      }
    }
  }
});

test('strict product-to-image alignment verifies Sickles, Hoes, Cultivators, and Student Desks with local verified photos', () => {
  const sickle = findProduct(SECTORS, 'agriculture', 'farm-implements-tools', 'sickles');
  assert.ok(sickle);
  assert.equal(sickle.product.imageVerified, true);
  assert.equal(sickle.product.image, '/images/products/agriculture/sickle-official.jpg');
  assert.equal(sickle.product.imageSource, 'Official Mansa Enterprises Catalogue');

  const hoe = findProduct(SECTORS, 'agriculture', 'farm-implements-tools', 'hoes');
  assert.ok(hoe);
  assert.equal(hoe.product.imageVerified, true);
  assert.ok(hoe.product.image.startsWith('/images/products/'));

  const cultivator = findProduct(SECTORS, 'agriculture', 'agricultural-machinery-equipment', 'cultivators');
  assert.ok(cultivator);
  assert.equal(cultivator.product.imageVerified, true);
  assert.ok(cultivator.product.image.startsWith('/images/products/'));

  const desk = findProduct(SECTORS, 'furniture', 'school-classroom-furniture', 'student-desks');
  assert.ok(desk);
  assert.equal(desk.product.imageVerified, true);
  assert.equal(desk.product.image, '/images/products/furniture/student-desks.jpg');
});

test('official contact details strictly enforce +91 92962 40972 and official email', () => {
  assert.equal(COMPANY.phoneDisplay, '+91 92962 40972');
  assert.equal(COMPANY.phoneHref, 'tel:+919296240972');
  assert.equal(COMPANY.whatsappHref, 'https://wa.me/919296240972');
  assert.equal(COMPANY.email, 'sales.teammansa@gmail.com');
  assert.equal(COMPANY.furnitureBrand, 'TEXON');
  assert.equal(COMPANY.established, 1987);
  assert.equal(CERTIFICATIONS.length, 11);
  assert.ok(PROJECTS.length >= 10);
});

test('deep product lookup and related products work across existing and newly added sectors', () => {
  const furniture = findSector(SECTORS, 'furniture');
  assert.ok(furniture);

  const school = findSubcategory(SECTORS, 'furniture', 'school-classroom-furniture');
  assert.ok(school);
  assert.equal(school.subcategory.products.length, 5);

  const desk = findProduct(SECTORS, 'furniture', 'school-classroom-furniture', 'student-desks');
  assert.ok(desk);
  assert.equal(desk.product.name, 'Student Desks');

  const office = findProduct(
    SECTORS,
    'office-supplies-stationery-printing',
    'printing-binding-finishing-equipment',
    'paper-shredders'
  );
  assert.ok(office);
  assert.equal(office.product.name, 'Paper Shredders');

  const industrial = findProduct(
    SECTORS,
    'industrial-engineering-utility',
    'welding-fabrication-cutting-equipment',
    'arc-welding-machines'
  );
  assert.ok(industrial);
  assert.equal(industrial.product.name, 'Arc Welding Machines');

  const packaging = findProduct(
    SECTORS,
    'packaging-warehousing-material-handling',
    'warehouse-storage-racking-systems',
    'pallet-racking-systems'
  );
  assert.ok(packaging);
  assert.equal(packaging.product.name, 'Pallet Racking Systems');

  const related = getRelatedProducts(SECTORS, 'furniture', 'school-classroom-furniture', 'student-desks', 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((r) => r.product.slug !== 'student-desks'));
});

test('global product search and multi-facet filtering match accurately across all 12 sectors', () => {
  const autoclaves = filterProducts(SECTORS, { query: 'Autoclave' });
  assert.ok(autoclaves.length >= 1);
  assert.equal(autoclaves[0].product.sectorSlug, 'hospital-medical-surgical');

  const palletRacks = filterProducts(SECTORS, { query: 'Pallet Racking' });
  assert.ok(palletRacks.length >= 1);
  assert.equal(palletRacks[0].product.sectorSlug, 'packaging-warehousing-material-handling');

  const omrSheets = filterProducts(SECTORS, { query: 'OMR Sheets' });
  assert.ok(omrSheets.length >= 1);
  assert.equal(omrSheets[0].product.sectorSlug, 'office-supplies-stationery-printing');

  const onlyHospitality = filterProducts(SECTORS, { sectorSlug: 'hotel-hospitality' });
  assert.ok(onlyHospitality.length > 80);
  assert.ok(onlyHospitality.every((r) => r.product.sectorSlug === 'hotel-hospitality'));

  const subFiltered = filterProducts(SECTORS, {
    sectorSlug: 'furniture',
    subcategorySlug: 'school-classroom-furniture',
  });
  assert.equal(subFiltered.length, 5);
});

test('quote form validation catches missing and malformed inputs', () => {
  const invalid = validateQuoteForm({
    fullName: 'A',
    organization: '',
    email: 'not-an-email',
    phone: '123',
    sector: '',
    productCategory: '',
    productName: '',
    quantity: '',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.organization);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.sector);
  assert.ok(invalid.errors.message);

  const valid = validateQuoteForm({
    fullName: 'Rajesh Kumar',
    organization: 'District Education Office, Ranchi',
    email: 'procurement@example.org',
    phone: '+91 92962 40972',
    sector: 'Office Supplies, Stationery & Printing',
    productCategory: 'Paper, Notebooks & Writing Pads',
    productName: 'A4 Paper',
    quantity: '500 reams',
    message: 'Need quotation for 500 reams of A4 copier paper for government office supply.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('asset URL safety helper blocks javascript: and traversal schemes', () => {
  assert.equal(isSafeAssetUrl('/images/products/furniture/student-desks.jpg'), true);
  assert.equal(isSafeAssetUrl('/certificates/seal-iso-9001.png'), true);
  assert.equal(isSafeAssetUrl('https://example.com/photo.jpg'), true);
  assert.equal(isSafeAssetUrl('javascript:alert(1)'), false);
  assert.equal(isSafeAssetUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeAssetUrl('/images/../etc/passwd'), false);
});

test('mergeCatalogData enforces publish visibility, safe isolated deletions, and overrides', () => {
  const state = {
    customSectors: [
      {
        order: 13,
        slug: 'renewable-power',
        name: 'Renewable Power Systems',
        shortName: 'Renewable Power',
        tagline: 'Clean energy systems',
        description: 'Institutional solar and battery solutions.',
        heroImage: '/images/company/ranchi-warehouse.jpg',
        boardImage: '/images/company/ranchi-warehouse.jpg',
        subcategories: [],
      },
    ],
    deletedSectors: [],
    sectorOverrides: {},
    customSubcategories: [
      {
        slug: 'microgrids',
        sectorSlug: 'renewable-power',
        name: 'Solar Microgrids',
        description: 'Campus microgrid installations.',
        image: '/images/company/ranchi-warehouse.jpg',
        products: [],
      },
    ],
    deletedSubcategories: [],
    subcategoryOverrides: {},
    customProducts: [
      {
        productId: 'renewable-power/microgrids/hybrid-inverter',
        slug: 'hybrid-inverter',
        name: 'Hybrid Solar Inverter',
        sectorId: 'renewable-power',
        sectorSlug: 'renewable-power',
        categoryId: 'microgrids',
        subcategorySlug: 'microgrids',
        shortDescription: '10kVA hybrid inverter',
        description: 'Institutional hybrid solar inverter.',
        image: '',
        imageSource: 'Pending Authentic Catalogue Photo',
        imageVerified: false,
        gallery: [],
        published: false,
      },
    ],
    deletedProducts: ['furniture/school-classroom-furniture/classroom-chairs'],
    productOverrides: {
      'furniture/school-classroom-furniture/student-desks': {
        description: 'Updated custom description for student desks.',
        specifications: [{ label: 'Frame', value: 'CRCA Steel' }],
        features: ['Powder coated finish'],
      },
    },
  };

  const publicCatalog = mergeCatalogData(SECTORS, state, false);
  const adminCatalog = mergeCatalogData(SECTORS, state, true);

  assert.equal(publicCatalog.length, 13);
  assert.equal(adminCatalog.length, 13);

  // Unpublished custom product is hidden from public visitors but visible to admins
  const publicMicro = findSubcategory(publicCatalog, 'renewable-power', 'microgrids');
  const adminMicro = findSubcategory(adminCatalog, 'renewable-power', 'microgrids');
  assert.equal(publicMicro?.subcategory.products.length, 0);
  assert.equal(adminMicro?.subcategory.products.length, 1);
  assert.equal(adminMicro?.subcategory.products[0].published, false);

  // Deleting one product does not affect sibling products in the same subcategory
  const school = findSubcategory(publicCatalog, 'furniture', 'school-classroom-furniture');
  assert.ok(school);
  assert.equal(school.subcategory.products.some((p) => p.slug === 'classroom-chairs'), false);
  const updatedDesk = school.subcategory.products.find((p) => p.slug === 'student-desks');
  assert.equal(updatedDesk?.description, 'Updated custom description for student desks.');
  assert.deepEqual(updatedDesk?.specifications, [{ label: 'Frame', value: 'CRCA Steel' }]);
  assert.deepEqual(updatedDesk?.features, ['Powder coated finish']);
});

test('specification/feature normalization and OpenAI prompt builder stay clean and accurate', () => {
  const specs = normalizeSpecifications([
    { label: '  Material ', value: ' Stainless Steel  ' },
    { label: '', value: 'Ignored' },
  ]);
  assert.deepEqual(specs, [{ label: 'Material', value: 'Stainless Steel' }]);

  const feats = normalizeFeatures(['  ISO certified ', '', '  Rust resistant']);
  assert.deepEqual(feats, ['ISO certified', 'Rust resistant']);

  const prompt = buildProductImagePrompt({
    productName: 'Rotary Tiller',
    sectorName: 'Agriculture Sector',
    subcategoryName: 'Agricultural Machinery & Equipment',
  });
  assert.ok(prompt.includes('Rotary Tiller'));
  assert.ok(prompt.includes('Agricultural Machinery & Equipment'));
  assert.ok(prompt.includes('pure white seamless studio background'));
});

test('appearance theme preference parser and Light/Dark/System resolver work deterministically', async () => {
  const { parseThemePreference, resolveEffectiveTheme } = await import('../context/ThemeContext.tsx');
  assert.equal(parseThemePreference('light'), 'light');
  assert.equal(parseThemePreference('dark'), 'dark');
  assert.equal(parseThemePreference('system'), 'system');
  assert.equal(parseThemePreference(null), 'system');
  assert.equal(parseThemePreference('invalid-value'), 'system');

  assert.equal(resolveEffectiveTheme('light', true), 'light');
  assert.equal(resolveEffectiveTheme('light', false), 'light');
  assert.equal(resolveEffectiveTheme('dark', false), 'dark');
  assert.equal(resolveEffectiveTheme('dark', true), 'dark');
  assert.equal(resolveEffectiveTheme('system', true), 'dark');
  assert.equal(resolveEffectiveTheme('system', false), 'light');
});
