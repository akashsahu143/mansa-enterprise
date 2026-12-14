import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import zlib from 'node:zlib';
import sharp from 'sharp';
import { readStore, writeStore, getMergedCatalog, type EnquiryStatus } from './server/store.ts';
import {
  getAdminAuthStatus,
  claimFirstRunAdmin,
  authenticateAdmin,
  revokeSessionToken,
  isAdminRequest,
  requireAdmin,
} from './server/auth.ts';
import { generateProductImageWithOpenAI, isOpenAiImageConfigured } from './server/aiImage.ts';
import { getCatalogPackImage, upsertCatalogPackImage } from './server/catalogImagePack.ts';
import { validateQuoteForm, isSafeAssetUrl } from './src/utils/catalogLogic.ts';
import { normalizeSpecifications, normalizeFeatures } from './src/utils/catalogHelpers.ts';
import { slugify } from './src/data/sectorsPart1.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Lightweight per-IP rate limiting for public write & auth routes
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) return false;
  bucket.count += 1;
  return true;
}

function getClientKey(req: express.Request, scope: string): string {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  return `${scope}:${ip}`;
}

async function saveOptimizedImageBuffer(raw: Buffer, prefixSlug: string): Promise<string> {
  const image = sharp(raw, { limitInputPixels: 25_000_000, failOn: 'error' });
  const meta = await image.metadata();
  if (!meta.format || !['jpeg', 'png', 'webp'].includes(meta.format)) {
    throw new Error('UNSUPPORTED_FORMAT');
  }

  const optimized = await image
    .rotate()
    .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .jpeg({ quality: 84, progressive: true, mozjpeg: true })
    .toBuffer();

  const uploadDir = path.resolve(process.cwd(), 'public/images/products/uploads');
  fs.mkdirSync(uploadDir, { recursive: true });

  const safeSlug = prefixSlug.replace(/[^a-z0-9_-]/gi, '').slice(0, 100) || 'asset';
  const sha16 = crypto.createHash('sha1').update(optimized).digest('hex').slice(0, 16);
  const hash = sha16.slice(0, 10);
  const filename = `${safeSlug}-${hash}.jpg`;
  const targetPath = path.resolve(uploadDir, filename);

  if (!targetPath.startsWith(uploadDir + path.sep)) {
    throw new Error('INVALID_PATH');
  }

  upsertCatalogPackImage('uploads', filename, optimized, sha16);
  try {
    fs.writeFileSync(targetPath, optimized);
  } catch {
    // uploads.pack remains authoritative even if public/ is read-only
  }
  return `/images/products/uploads/${filename}`;
}

function decodeBase64DataUrl(dataUrl: string): Buffer | null {
  const match = /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl.trim());
  if (!match) return null;
  const buf = Buffer.from(match[2], 'base64');
  if (buf.length === 0 || buf.length > 6 * 1024 * 1024) return null;
  return buf;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  // =========================================================================
  // FAST CACHED STATIC IMAGE & CERTIFICATE SERVING (BYPASSES VITE DEV PIPELINE)
  // =========================================================================

  const imageStaticOptions: Parameters<typeof express.static>[1] = {
    maxAge: '1d',
    etag: true,
    lastModified: true,
    fallthrough: true,
  };
  app.get('/images/products/catalog/:sectorSlug/:filename', (req, res, next) => {
    const entry = getCatalogPackImage(req.params.sectorSlug, req.params.filename);
    if (!entry) {
      next();
      return;
    }
    if (req.headers['if-none-match'] === entry.etag) {
      res.status(304).end();
      return;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('ETag', entry.etag);
    res.status(200).send(entry.buffer);
  });
  app.get('/images/products/uploads/:filename', (req, res, next) => {
    const entry = getCatalogPackImage('uploads', req.params.filename);
    if (!entry) {
      next();
      return;
    }
    if (req.headers['if-none-match'] === entry.etag) {
      res.status(304).end();
      return;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('ETag', entry.etag);
    res.status(200).send(entry.buffer);
  });
  app.use('/images', express.static(path.resolve(process.cwd(), 'public/images'), imageStaticOptions));
  app.use('/certificates', express.static(path.resolve(process.cwd(), 'public/certificates'), imageStaticOptions));
  app.use('/src/assets/images', express.static(path.resolve(process.cwd(), 'src/assets/images'), imageStaticOptions));

  // =========================================================================
  // PUBLIC API ROUTES (WITH GZIP + ETAG CACHING FOR PUBLIC /api/catalog)
  // =========================================================================

  let cachedPublicCatalog: { json: Buffer; gzip: Buffer; etag: string } | null = null;
  function invalidateCatalogCache() {
    cachedPublicCatalog = null;
  }
  function getPublicCatalogPayload() {
    if (!cachedPublicCatalog) {
      const merged = getMergedCatalog(false);
      const json = Buffer.from(JSON.stringify(merged), 'utf8');
      const gzip = zlib.gzipSync(json, { level: 6 });
      const hash = crypto.createHash('sha1').update(json).digest('hex').slice(0, 16);
      cachedPublicCatalog = { json, gzip, etag: `"${hash}"` };
    }
    return cachedPublicCatalog;
  }

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'mansa-enterprises' });
  });

  app.get('/api/catalog', (req, res) => {
    // Authenticated administrators receive all items including unpublished drafts without public cache
    if (isAdminRequest(req)) {
      const mergedAdmin = getMergedCatalog(true);
      res.setHeader('Cache-Control', 'private, no-store');
      res.status(200).json(mergedAdmin);
      return;
    }

    const payload = getPublicCatalogPayload();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('ETag', payload.etag);
    res.setHeader('Vary', 'Accept-Encoding, Authorization');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

    if (req.headers['if-none-match'] === payload.etag) {
      res.status(304).end();
      return;
    }

    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    if (acceptEncoding.includes('gzip')) {
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Content-Length', String(payload.gzip.length));
      res.status(200).end(payload.gzip);
      return;
    }

    res.setHeader('Content-Length', String(payload.json.length));
    res.status(200).end(payload.json);
  });

  app.post('/api/enquiries', (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'enquiry'), 20, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many submissions. Please try again in a few minutes.' });
      return;
    }

    const body = req.body || {};
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ error: 'Invalid submission detected.' });
      return;
    }

    const payload = {
      fullName: String(body.fullName || '').trim().slice(0, 120),
      organization: String(body.organization || '').trim().slice(0, 160),
      email: String(body.email || '').trim().slice(0, 160),
      phone: String(body.phone || '').trim().slice(0, 30),
      sector: String(body.sector || '').trim().slice(0, 120),
      productCategory: String(body.productCategory || '').trim().slice(0, 140),
      productName: String(body.productName || '').trim().slice(0, 140),
      quantity: String(body.quantity || '').trim().slice(0, 40),
      message: String(body.message || '').trim().slice(0, 2000),
    };

    const validation = validateQuoteForm(payload);
    if (!validation.valid) {
      res.status(400).json({ error: 'Please correct the highlighted fields.', fieldErrors: validation.errors });
      return;
    }

    const store = readStore();
    const nextSeq = store.enquiries.length + 1;
    const referenceCode = `ME-${new Date().getFullYear()}-${String(nextSeq).padStart(4, '0')}`;
    const now = new Date().toISOString();

    const record = {
      id: crypto.randomUUID(),
      referenceCode,
      type: (body.type === 'contact' ? 'contact' : 'quote') as 'quote' | 'contact',
      ...payload,
      status: 'new' as EnquiryStatus,
      createdAt: now,
      updatedAt: now,
    };

    store.enquiries.unshift(record);
    writeStore(store);

    res.status(201).json({
      id: record.id,
      referenceCode: record.referenceCode,
      createdAt: record.createdAt,
      message: 'Your enquiry has been recorded by the Mansa Enterprises sales desk.',
    });
  });

  // =========================================================================
  // ADMIN AUTH ROUTES
  // =========================================================================

  app.get('/api/admin/status', (_req, res) => {
    res.json({
      ...getAdminAuthStatus(),
      aiImageConfigured: isOpenAiImageConfigured(),
    });
  });

  app.get('/api/admin/verify', requireAdmin, (_req, res) => {
    res.json({ ok: true, aiImageConfigured: isOpenAiImageConfigured() });
  });

  app.post('/api/admin/setup', (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'admin-auth'), 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many attempts. Please try again later.' });
      return;
    }
    const password = String(req.body?.password || '');
    const result = claimFirstRunAdmin(password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json({ token: result.token, aiImageConfigured: isOpenAiImageConfigured() });
  });

  app.post('/api/admin/login', (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'admin-auth'), 15, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many login attempts. Please try again later.' });
      return;
    }
    const password = String(req.body?.password || '');
    const result = authenticateAdmin(password);
    if (!result.ok) {
      res.status(401).json({ error: result.error });
      return;
    }
    res.json({ token: result.token, aiImageConfigured: isOpenAiImageConfigured() });
  });

  app.post('/api/admin/logout', requireAdmin, (req, res) => {
    const auth = req.headers.authorization || '';
    if (auth.startsWith('Bearer ')) {
      revokeSessionToken(auth.slice(7).trim());
    }
    res.json({ ok: true });
  });

  // =========================================================================
  // ADMIN ENQUIRIES & BANNER ROUTES
  // =========================================================================

  app.get('/api/admin/enquiries', requireAdmin, (_req, res) => {
    const store = readStore();
    res.json({ enquiries: store.enquiries });
  });

  app.patch('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
    const allowed: EnquiryStatus[] = ['new', 'in_review', 'quoted', 'closed'];
    const status = String(req.body?.status || '') as EnquiryStatus;
    if (!allowed.includes(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const store = readStore();
    const idx = store.enquiries.findIndex((e) => e.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    store.enquiries[idx].status = status;
    store.enquiries[idx].updatedAt = new Date().toISOString();
    writeStore(store);
    res.json({ enquiry: store.enquiries[idx] });
  });

  app.put('/api/admin/banner', requireAdmin, (req, res) => {
    const headline = String(req.body?.headline || '').trim().slice(0, 120);
    const supportingText = String(req.body?.supportingText || '').trim().slice(0, 260);
    const announcement = String(req.body?.announcement || '').trim().slice(0, 200);
    if (!headline || !supportingText) {
      res.status(400).json({ error: 'Headline and supporting text are required.' });
      return;
    }
    const store = readStore();
    store.banner = { headline, supportingText, announcement };
    writeStore(store);
    invalidateCatalogCache();
    res.json({ banner: store.banner });
  });

  // =========================================================================
  // ADMIN GENERIC PERMANENT IMAGE UPLOAD & OPENAI AI IMAGE GENERATION
  // =========================================================================

  app.post(
    '/api/admin/uploads/image',
    requireAdmin,
    express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '6mb' }),
    async (req, res) => {
      if (!checkRateLimit(getClientKey(req, 'admin-upload'), 120, 15 * 60 * 1000)) {
        res.status(429).json({ error: 'Too many uploads. Please wait a few minutes and try again.' });
        return;
      }
      const raw = req.body;
      if (!Buffer.isBuffer(raw) || raw.length === 0) {
        res.status(400).json({ error: 'Please upload a valid JPG, PNG, or WebP image file (up to 6 MB).' });
        return;
      }
      const hint = String(req.headers['x-asset-name'] || 'upload');
      try {
        const publicPath = await saveOptimizedImageBuffer(raw, slugify(hint) || 'upload');
        res.status(201).json({ ok: true, image: publicPath });
      } catch (err) {
        const msg =
          err instanceof Error && err.message === 'UNSUPPORTED_FORMAT'
            ? 'Unsupported image format. Please use JPG, PNG, or WebP.'
            : 'The uploaded file could not be processed as a valid image.';
        res.status(400).json({ error: msg });
      }
    }
  );

  app.post('/api/admin/ai/generate-image', requireAdmin, async (req, res) => {
    if (!checkRateLimit(getClientKey(req, 'admin-ai-image'), 30, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many AI generation requests. Please wait a few minutes.' });
      return;
    }

    const productName = String(req.body?.productName || '').trim().slice(0, 140);
    const sectorName = String(req.body?.sectorName || '').trim().slice(0, 100);
    const subcategoryName = String(req.body?.subcategoryName || '').trim().slice(0, 100);
    const customPrompt = String(req.body?.prompt || '').trim().slice(0, 500);

    if (!productName && !customPrompt) {
      res.status(400).json({ error: 'Please enter a product name or image prompt.' });
      return;
    }

    const outcome = await generateProductImageWithOpenAI({
      productName: productName || customPrompt,
      sectorName,
      subcategoryName,
      customPrompt,
    });

    if (!outcome.ok) {
      res.status(outcome.status).json({ error: outcome.error });
      return;
    }

    res.status(200).json(outcome.result);
  });

  app.post('/api/admin/uploads/approve-ai', requireAdmin, express.json({ limit: '4mb' }), async (req, res) => {
    const dataUrl = String(req.body?.imageDataUrl || '');
    const hint = String(req.body?.name || 'ai-product');
    const buf = decodeBase64DataUrl(dataUrl);
    if (!buf) {
      res.status(400).json({ error: 'Invalid AI image payload.' });
      return;
    }
    try {
      const publicPath = await saveOptimizedImageBuffer(buf, `ai-${slugify(hint) || 'asset'}`);
      res.status(201).json({ ok: true, image: publicPath });
    } catch {
      res.status(400).json({ error: 'Failed to save approved AI image.' });
    }
  });

  // =========================================================================
  // ADMIN SECTORS CRUD
  // =========================================================================

  app.post('/api/admin/sectors', requireAdmin, (req, res) => {
    const cleanName = String(req.body?.name || '').trim().slice(0, 120);
    const cleanShort = String(req.body?.shortName || '').trim().slice(0, 60) || cleanName;
    const cleanTagline = String(req.body?.tagline || '').trim().slice(0, 180);
    const cleanDesc = String(req.body?.description || '').trim().slice(0, 1200);
    const cleanHero = String(req.body?.heroImage || '').trim();
    const cleanBrandHighlight = String(req.body?.brandHighlight || '').trim().slice(0, 300);

    if (!cleanName || !cleanDesc) {
      res.status(400).json({ error: 'Sector name and description are required.' });
      return;
    }

    const slug = slugify(cleanName);
    if (!slug) {
      res.status(400).json({ error: 'Please provide a valid sector name.' });
      return;
    }

    const merged = getMergedCatalog(true);
    if (merged.sectors.some((s) => s.slug === slug)) {
      res.status(409).json({ error: 'A sector with this name already exists.' });
      return;
    }

    if (cleanHero && !isSafeAssetUrl(cleanHero)) {
      res.status(400).json({ error: 'Hero image URL must be a valid local /images/ path or https:// URL.' });
      return;
    }

    const resolvedHero = cleanHero || '/images/company/ranchi-warehouse.jpg';
    const newSector = {
      order: merged.sectors.length + 1,
      slug,
      name: cleanName,
      shortName: cleanShort,
      tagline: cleanTagline || `${cleanName} manufacturing and institutional supply solutions.`,
      description: cleanDesc,
      heroImage: resolvedHero,
      boardImage: resolvedHero,
      accentTheme: 'default' as const,
      ...(cleanBrandHighlight ? { brandHighlight: cleanBrandHighlight } : {}),
      subcategories: [],
    };

    const store = readStore();
    store.deletedSectors = store.deletedSectors.filter((s) => s !== slug);
    store.customSectors.push(newSector);
    writeStore(store);
    invalidateCatalogCache();
    res.status(201).json({ sector: newSector });
  });

  app.patch('/api/admin/sectors/:sectorSlug', requireAdmin, (req, res) => {
    const { sectorSlug } = req.params;
    const merged = getMergedCatalog(true);
    if (!merged.sectors.some((s) => s.slug === sectorSlug)) {
      res.status(404).json({ error: 'Sector not found.' });
      return;
    }

    const updates: Record<string, string> = {};
    if (typeof req.body?.name === 'string' && req.body.name.trim()) {
      updates.name = req.body.name.trim().slice(0, 120);
    }
    if (typeof req.body?.shortName === 'string' && req.body.shortName.trim()) {
      updates.shortName = req.body.shortName.trim().slice(0, 60);
    }
    if (typeof req.body?.tagline === 'string' && req.body.tagline.trim()) {
      updates.tagline = req.body.tagline.trim().slice(0, 180);
    }
    if (typeof req.body?.description === 'string' && req.body.description.trim()) {
      updates.description = req.body.description.trim().slice(0, 1200);
    }
    if (typeof req.body?.brandHighlight === 'string') {
      updates.brandHighlight = req.body.brandHighlight.trim().slice(0, 300);
    }
    if (typeof req.body?.heroImage === 'string' && req.body.heroImage.trim()) {
      const img = req.body.heroImage.trim();
      if (!isSafeAssetUrl(img)) {
        res.status(400).json({ error: 'Hero image URL must be a valid local /images/ path or https:// URL.' });
        return;
      }
      updates.heroImage = img;
    }

    const store = readStore();
    store.sectorOverrides[sectorSlug] = { ...(store.sectorOverrides[sectorSlug] || {}), ...updates };
    writeStore(store);
    invalidateCatalogCache();
    res.json({ ok: true, sectorSlug, updates });
  });

  app.post(
    '/api/admin/sectors/:sectorSlug/image',
    requireAdmin,
    express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '6mb' }),
    async (req, res) => {
      const { sectorSlug } = req.params;
      const merged = getMergedCatalog(true);
      if (!merged.sectors.some((s) => s.slug === sectorSlug)) {
        res.status(404).json({ error: 'Sector not found.' });
        return;
      }
      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({ error: 'Please upload a valid JPG, PNG, or WebP image file.' });
        return;
      }
      try {
        const publicPath = await saveOptimizedImageBuffer(req.body, `sector-${sectorSlug}`);
        const store = readStore();
        store.sectorOverrides[sectorSlug] = {
          ...(store.sectorOverrides[sectorSlug] || {}),
          heroImage: publicPath,
        };
        writeStore(store);
        invalidateCatalogCache();
        res.json({ ok: true, image: publicPath });
      } catch {
        res.status(400).json({ error: 'Could not process uploaded sector image.' });
      }
    }
  );

  app.delete('/api/admin/sectors/:sectorSlug', requireAdmin, (req, res) => {
    const { sectorSlug } = req.params;
    const merged = getMergedCatalog(true);
    if (!merged.sectors.some((s) => s.slug === sectorSlug)) {
      res.status(404).json({ error: 'Sector not found.' });
      return;
    }

    const store = readStore();
    const isCustom = store.customSectors.some((s) => s.slug === sectorSlug);
    if (isCustom) {
      store.customSectors = store.customSectors.filter((s) => s.slug !== sectorSlug);
      // Clean up custom children belonging strictly to this deleted custom sector
      store.customSubcategories = store.customSubcategories.filter((sc) => sc.sectorSlug !== sectorSlug);
      store.customProducts = store.customProducts.filter((p) => p.sectorSlug !== sectorSlug);
    } else if (!store.deletedSectors.includes(sectorSlug)) {
      store.deletedSectors.push(sectorSlug);
    }
    delete store.sectorOverrides[sectorSlug];
    writeStore(store);
    invalidateCatalogCache();
    res.json({ ok: true, deletedSectorSlug: sectorSlug });
  });

  // =========================================================================
  // ADMIN SUBCATEGORIES / CATEGORIES CRUD
  // =========================================================================

  app.post('/api/admin/sectors/:sectorSlug/subcategories', requireAdmin, (req, res) => {
    const { sectorSlug } = req.params;
    const cleanName = String(req.body?.name || '').trim().slice(0, 120);
    const cleanDesc = String(req.body?.description || '').trim().slice(0, 600);
    const cleanImg = String(req.body?.image || '').trim();

    if (!cleanName) {
      res.status(400).json({ error: 'Category name is required.' });
      return;
    }

    const merged = getMergedCatalog(true);
    const sector = merged.sectors.find((s) => s.slug === sectorSlug);
    if (!sector) {
      res.status(404).json({ error: 'Target sector not found.' });
      return;
    }

    const slug = slugify(cleanName);
    if (!slug) {
      res.status(400).json({ error: 'Please provide a valid category name.' });
      return;
    }
    if (sector.subcategories.some((sc) => sc.slug === slug)) {
      res.status(409).json({ error: 'A category with this name already exists in this sector.' });
      return;
    }

    if (cleanImg && !isSafeAssetUrl(cleanImg)) {
      res.status(400).json({ error: 'Category image URL must be a valid local /images/ path or https:// URL.' });
      return;
    }

    const newSub = {
      slug,
      sectorSlug,
      name: cleanName,
      description: cleanDesc || `${cleanName} institutional supply portfolio under ${sector.name}.`,
      image: cleanImg || sector.heroImage,
      products: [],
    };

    const store = readStore();
    const subKey = `${sectorSlug}/${slug}`;
    store.deletedSubcategories = store.deletedSubcategories.filter((k) => k !== subKey);
    store.customSubcategories.push(newSub);
    writeStore(store);
    invalidateCatalogCache();
    res.status(201).json({ subcategory: newSub });
  });

  app.patch('/api/admin/sectors/:sectorSlug/subcategories/:subcategorySlug', requireAdmin, (req, res) => {
    const { sectorSlug, subcategorySlug } = req.params;
    const merged = getMergedCatalog(true);
    const sector = merged.sectors.find((s) => s.slug === sectorSlug);
    const sub = sector?.subcategories.find((sc) => sc.slug === subcategorySlug);
    if (!sector || !sub) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }

    const updates: Record<string, string> = {};
    if (typeof req.body?.name === 'string' && req.body.name.trim()) {
      updates.name = req.body.name.trim().slice(0, 120);
    }
    if (typeof req.body?.description === 'string' && req.body.description.trim()) {
      updates.description = req.body.description.trim().slice(0, 600);
    }
    if (typeof req.body?.image === 'string' && req.body.image.trim()) {
      const img = req.body.image.trim();
      if (!isSafeAssetUrl(img)) {
        res.status(400).json({ error: 'Category image URL must be a valid local /images/ path or https:// URL.' });
        return;
      }
      updates.image = img;
    }

    const key = `${sectorSlug}/${subcategorySlug}`;
    const store = readStore();
    store.subcategoryOverrides[key] = { ...(store.subcategoryOverrides[key] || {}), ...updates };
    writeStore(store);
    invalidateCatalogCache();
    res.json({ ok: true, key, updates });
  });

  app.post(
    '/api/admin/sectors/:sectorSlug/subcategories/:subcategorySlug/image',
    requireAdmin,
    express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '6mb' }),
    async (req, res) => {
      const { sectorSlug, subcategorySlug } = req.params;
      const merged = getMergedCatalog(true);
      const sub = merged.sectors
        .find((s) => s.slug === sectorSlug)
        ?.subcategories.find((sc) => sc.slug === subcategorySlug);
      if (!sub) {
        res.status(404).json({ error: 'Category not found.' });
        return;
      }
      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({ error: 'Please upload a valid JPG, PNG, or WebP image file.' });
        return;
      }
      try {
        const publicPath = await saveOptimizedImageBuffer(req.body, `cat-${sectorSlug}__${subcategorySlug}`);
        const key = `${sectorSlug}/${subcategorySlug}`;
        const store = readStore();
        store.subcategoryOverrides[key] = { ...(store.subcategoryOverrides[key] || {}), image: publicPath };
        writeStore(store);
        invalidateCatalogCache();
        res.json({ ok: true, image: publicPath });
      } catch {
        res.status(400).json({ error: 'Could not process uploaded category image.' });
      }
    }
  );

  app.delete('/api/admin/sectors/:sectorSlug/subcategories/:subcategorySlug', requireAdmin, (req, res) => {
    const { sectorSlug, subcategorySlug } = req.params;
    const merged = getMergedCatalog(true);
    const sub = merged.sectors
      .find((s) => s.slug === sectorSlug)
      ?.subcategories.find((sc) => sc.slug === subcategorySlug);
    if (!sub) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }

    const key = `${sectorSlug}/${subcategorySlug}`;
    const store = readStore();
    const isCustom = store.customSubcategories.some(
      (sc) => sc.sectorSlug === sectorSlug && sc.slug === subcategorySlug
    );
    if (isCustom) {
      store.customSubcategories = store.customSubcategories.filter(
        (sc) => !(sc.sectorSlug === sectorSlug && sc.slug === subcategorySlug)
      );
      store.customProducts = store.customProducts.filter(
        (p) => !(p.sectorSlug === sectorSlug && p.subcategorySlug === subcategorySlug)
      );
    } else if (!store.deletedSubcategories.includes(key)) {
      store.deletedSubcategories.push(key);
    }
    delete store.subcategoryOverrides[key];
    writeStore(store);
    invalidateCatalogCache();
    res.json({ ok: true, deletedSubcategoryKey: key });
  });

  // =========================================================================
  // ADMIN PRODUCTS CRUD & IMAGE MANAGEMENT
  // =========================================================================

  app.post('/api/admin/products', requireAdmin, (req, res) => {
    const {
      sectorSlug,
      subcategorySlug,
      name,
      shortDescription,
      description,
      image,
      imageSource,
      brandNote,
      specifications,
      features,
      published,
    } = req.body || {};

    const cleanName = String(name || '').trim().slice(0, 120);
    const cleanSector = String(sectorSlug || '').trim();
    const cleanSub = String(subcategorySlug || '').trim();
    const cleanImg = String(image || '').trim();

    if (!cleanName || !cleanSector || !cleanSub) {
      res.status(400).json({ error: 'Sector, category, and product name are required.' });
      return;
    }

    const merged = getMergedCatalog(true);
    const sector = merged.sectors.find((s) => s.slug === cleanSector);
    const sub = sector?.subcategories.find((sc) => sc.slug === cleanSub);
    if (!sector || !sub) {
      res.status(404).json({ error: 'Target sector or category was not found.' });
      return;
    }

    if (cleanImg && !isSafeAssetUrl(cleanImg)) {
      res.status(400).json({ error: 'Image URL must be a valid local /images/ path or https:// URL.' });
      return;
    }

    const slug = slugify(cleanName);
    if (!slug) {
      res.status(400).json({ error: 'Please provide a valid product name.' });
      return;
    }
    if (sub.products.some((p) => p.slug === slug)) {
      res.status(409).json({ error: 'A product with this name already exists in this category.' });
      return;
    }

    const hasCustomImage = Boolean(cleanImg);
    const resolvedImage = hasCustomImage ? cleanImg : '';
    const cleanSpecs = normalizeSpecifications(specifications);
    const cleanFeatures = normalizeFeatures(features);
    const cleanBrand =
      typeof brandNote === 'string' && brandNote.trim()
        ? brandNote.trim().slice(0, 100)
        : cleanSector === 'furniture'
        ? 'TEXON by Mansa Enterprises'
        : undefined;

    const newProduct = {
      productId: `${cleanSector}/${cleanSub}/${slug}`,
      slug,
      name: cleanName,
      sectorId: cleanSector,
      sectorSlug: cleanSector,
      categoryId: cleanSub,
      subcategorySlug: cleanSub,
      shortDescription:
        String(shortDescription || '').trim().slice(0, 260) ||
        `${cleanName} supplied under ${sub.name} for institutional and B2B procurement.`,
      description:
        String(description || '').trim().slice(0, 2000) ||
        `Mansa Enterprises supplies ${cleanName} under our ${sub.name} portfolio (${sector.name}).`,
      image: resolvedImage,
      imageSource: hasCustomImage
        ? String(imageSource || 'Admin Verified Upload').trim().slice(0, 100)
        : 'Pending Authentic Catalogue Photo',
      imageVerified: hasCustomImage,
      gallery: hasCustomImage ? [resolvedImage] : [],
      brandNote: cleanBrand,
      ...(cleanSpecs.length > 0 ? { specifications: cleanSpecs } : {}),
      ...(cleanFeatures.length > 0 ? { features: cleanFeatures } : {}),
      published: published !== false,
    };

    const store = readStore();
    const key = newProduct.productId;
    store.deletedProducts = store.deletedProducts.filter((k) => k !== key);
    store.customProducts.push(newProduct);
    writeStore(store);
    invalidateCatalogCache();
    res.status(201).json({ product: newProduct });
  });

  app.post(
    '/api/admin/products/:sectorSlug/:subcategorySlug/:productSlug/image',
    requireAdmin,
    express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '6mb' }),
    async (req, res) => {
      if (!checkRateLimit(getClientKey(req, 'admin-upload'), 120, 15 * 60 * 1000)) {
        res.status(429).json({ error: 'Too many uploads. Please wait a few minutes and try again.' });
        return;
      }

      const raw = req.body;
      if (!Buffer.isBuffer(raw) || raw.length === 0) {
        res.status(400).json({ error: 'Please upload a valid JPG, PNG, or WebP image file (up to 6 MB).' });
        return;
      }

      const { sectorSlug, subcategorySlug, productSlug } = req.params;
      const merged = getMergedCatalog(true);
      const sector = merged.sectors.find((s) => s.slug === sectorSlug);
      const sub = sector?.subcategories.find((sc) => sc.slug === subcategorySlug);
      const prod = sub?.products.find((p) => p.slug === productSlug);
      if (!sector || !sub || !prod) {
        res.status(404).json({ error: 'Target product was not found in the catalogue.' });
        return;
      }

      try {
        const publicPath = await saveOptimizedImageBuffer(raw, `${sector.slug}__${sub.slug}__${prod.slug}`);
        const key = `${sector.slug}/${sub.slug}/${prod.slug}`;
        const store = readStore();
        store.productOverrides[key] = {
          ...(store.productOverrides[key] || {}),
          image: publicPath,
          imageSource: 'Official Admin Photo Upload',
          imageVerified: true,
          gallery: [publicPath],
        };
        writeStore(store);
        invalidateCatalogCache();

        res.status(200).json({ ok: true, key, image: publicPath });
      } catch (err) {
        const msg =
          err instanceof Error && err.message === 'UNSUPPORTED_FORMAT'
            ? 'Unsupported image format. Please use JPG, PNG, or WebP.'
            : 'The uploaded file could not be processed as a valid image.';
        res.status(400).json({ error: msg });
      }
    }
  );

  app.post(
    '/api/admin/products/:sectorSlug/:subcategorySlug/:productSlug/image/approve-ai',
    requireAdmin,
    express.json({ limit: '4mb' }),
    async (req, res) => {
      const { sectorSlug, subcategorySlug, productSlug } = req.params;
      const merged = getMergedCatalog(true);
      const sector = merged.sectors.find((s) => s.slug === sectorSlug);
      const sub = sector?.subcategories.find((sc) => sc.slug === subcategorySlug);
      const prod = sub?.products.find((p) => p.slug === productSlug);
      if (!sector || !sub || !prod) {
        res.status(404).json({ error: 'Target product was not found in the catalogue.' });
        return;
      }

      const dataUrl = String(req.body?.imageDataUrl || '');
      const buf = decodeBase64DataUrl(dataUrl);
      if (!buf) {
        res.status(400).json({ error: 'Invalid AI image payload.' });
        return;
      }

      try {
        const publicPath = await saveOptimizedImageBuffer(buf, `ai-${sector.slug}__${sub.slug}__${prod.slug}`);
        const key = `${sector.slug}/${sub.slug}/${prod.slug}`;
        const store = readStore();
        store.productOverrides[key] = {
          ...(store.productOverrides[key] || {}),
          image: publicPath,
          imageSource: 'AI Studio Product Photo (Admin Approved)',
          imageVerified: true,
          gallery: [publicPath],
        };
        writeStore(store);
        invalidateCatalogCache();
        res.status(200).json({ ok: true, key, image: publicPath });
      } catch {
        res.status(400).json({ error: 'Failed to save approved AI product image.' });
      }
    }
  );

  app.patch('/api/admin/products/:sectorSlug/:subcategorySlug/:productSlug', requireAdmin, (req, res) => {
    const { sectorSlug, subcategorySlug, productSlug } = req.params;
    const merged = getMergedCatalog(true);
    const prod = merged.sectors
      .find((s) => s.slug === sectorSlug)
      ?.subcategories.find((sc) => sc.slug === subcategorySlug)
      ?.products.find((p) => p.slug === productSlug);
    if (!prod) {
      res.status(404).json({ error: 'Target product was not found in the catalogue.' });
      return;
    }

    const key = `${sectorSlug}/${subcategorySlug}/${productSlug}`;
    const updates: Record<string, unknown> = {};

    if (typeof req.body?.name === 'string' && req.body.name.trim()) {
      updates.name = req.body.name.trim().slice(0, 120);
    }
    if (typeof req.body?.shortDescription === 'string' && req.body.shortDescription.trim()) {
      updates.shortDescription = req.body.shortDescription.trim().slice(0, 260);
    }
    if (typeof req.body?.description === 'string' && req.body.description.trim()) {
      updates.description = req.body.description.trim().slice(0, 2000);
    }
    if (typeof req.body?.brandNote === 'string') {
      updates.brandNote = req.body.brandNote.trim().slice(0, 100) || undefined;
    }
    if (Array.isArray(req.body?.specifications)) {
      updates.specifications = normalizeSpecifications(req.body.specifications);
    }
    if (Array.isArray(req.body?.features)) {
      updates.features = normalizeFeatures(req.body.features);
    }
    if (typeof req.body?.published === 'boolean') {
      updates.published = req.body.published;
    }
    if (typeof req.body?.image === 'string') {
      const trimmedImg = req.body.image.trim();
      if (!trimmedImg) {
        updates.image = '';
        updates.imageSource = 'Pending Authentic Catalogue Photo';
        updates.imageVerified = false;
        updates.gallery = [];
      } else {
        if (!isSafeAssetUrl(trimmedImg)) {
          res.status(400).json({ error: 'Image URL must be a safe local /images/ path or https:// URL.' });
          return;
        }
        updates.image = trimmedImg;
        updates.imageSource = String(req.body?.imageSource || 'Admin Verified Upload').trim().slice(0, 100);
        updates.imageVerified = true;
        updates.gallery = [trimmedImg];
      }
    }

    const store = readStore();
    store.productOverrides[key] = { ...(store.productOverrides[key] || {}), ...updates };
    writeStore(store);
    invalidateCatalogCache();
    res.json({ ok: true, key, updates });
  });

  app.delete('/api/admin/products/:sectorSlug/:subcategorySlug/:productSlug', requireAdmin, (req, res) => {
    const { sectorSlug, subcategorySlug, productSlug } = req.params;
    const merged = getMergedCatalog(true);
    const prod = merged.sectors
      .find((s) => s.slug === sectorSlug)
      ?.subcategories.find((sc) => sc.slug === subcategorySlug)
      ?.products.find((p) => p.slug === productSlug);
    if (!prod) {
      res.status(404).json({ error: 'Target product was not found in the catalogue.' });
      return;
    }

    const key = `${sectorSlug}/${subcategorySlug}/${productSlug}`;
    const store = readStore();
    const isCustom = store.customProducts.some((p) => p.productId === key);
    if (isCustom) {
      store.customProducts = store.customProducts.filter((p) => p.productId !== key);
    } else if (!store.deletedProducts.includes(key)) {
      store.deletedProducts.push(key);
    }
    delete store.productOverrides[key];
    writeStore(store);
    invalidateCatalogCache();
    res.json({ ok: true, deletedProductId: key });
  });

  // =========================================================================
  // VITE MIDDLEWARE (DEV) OR STATIC DIST (PROD)
  // =========================================================================

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        next();
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mansa Enterprises server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
