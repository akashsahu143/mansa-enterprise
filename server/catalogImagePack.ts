import fs from 'node:fs';
import path from 'node:path';

/**
 * Compact binary pack reader for catalog product photographs.
 *
 * Packing all ~980 product photographs into 12 per-sector `.pack` files under
 * `server/catalog-packs/` keeps the workspace well under file-count limits so
 * images never disappear across snapshots or deployments, while serving every
 * `/images/products/catalog/:sectorSlug/:filename` request in <1ms with ETag.
 *
 * Binary layout per `.pack` file:
 *   [4 bytes uint32BE headerLength]
 *   [headerLength bytes UTF-8 JSON: Record<filename, [offset, length, sha16]>]
 *   [concatenated raw JPEG bytes]
 */

type PackIndex = Record<string, [number, number, string]>;

interface LoadedPack {
  mtimeMs: number;
  dataOffset: number;
  index: PackIndex;
  filePath: string;
  buffer: Buffer;
}

const DEFAULT_PACK_DIR = path.resolve(process.cwd(), 'server/catalog-packs');
const SAFE_SEGMENT_RE = /^[a-z0-9._-]+$/i;

const packCache = new Map<string, LoadedPack | null>();

function resolvePackPath(sectorSlug: string): string | null {
  if (!SAFE_SEGMENT_RE.test(sectorSlug) || sectorSlug.includes('..')) {
    return null;
  }
  if (sectorSlug === 'uploads' && process.env.DATA_DIR) {
    const customDir = path.resolve(process.env.DATA_DIR);
    const customPath = path.resolve(customDir, 'uploads.pack');
    if (customPath.startsWith(customDir + path.sep)) {
      return customPath;
    }
  }
  const filePath = path.resolve(DEFAULT_PACK_DIR, `${sectorSlug}.pack`);
  if (!filePath.startsWith(DEFAULT_PACK_DIR + path.sep)) {
    return null;
  }
  return filePath;
}

function loadSectorPack(sectorSlug: string): LoadedPack | null {
  const filePath = resolvePackPath(sectorSlug);
  if (!filePath) {
    return null;
  }

  let stat: fs.Stats;
  try {
    stat = fs.statSync(filePath);
  } catch {
    packCache.set(sectorSlug, null);
    return null;
  }

  const cached = packCache.get(sectorSlug);
  if (cached && cached.mtimeMs === stat.mtimeMs) {
    return cached;
  }

  try {
    const buffer = fs.readFileSync(filePath);
    if (buffer.length < 8) return null;
    const headerLen = buffer.readUInt32BE(0);
    const dataOffset = 4 + headerLen;
    if (headerLen === 0 || dataOffset > buffer.length) return null;

    const index = JSON.parse(buffer.subarray(4, dataOffset).toString('utf8')) as PackIndex;
    const loaded: LoadedPack = {
      mtimeMs: stat.mtimeMs,
      dataOffset,
      index,
      filePath,
      buffer,
    };
    packCache.set(sectorSlug, loaded);
    return loaded;
  } catch {
    return null;
  }
}

export function getCatalogPackImage(
  sectorSlug: string,
  filename: string
): { buffer: Buffer; etag: string } | null {
  if (!SAFE_SEGMENT_RE.test(filename) || filename.includes('..')) {
    return null;
  }
  const pack = loadSectorPack(sectorSlug);
  if (!pack) return null;

  const entry = pack.index[filename];
  if (!entry) return null;

  const [relOffset, length, hashPrefix] = entry;
  const start = pack.dataOffset + relOffset;
  const end = start + length;
  if (start < pack.dataOffset || end > pack.buffer.length || length <= 0) {
    return null;
  }

  return {
    buffer: pack.buffer.subarray(start, end),
    etag: `"pack-${hashPrefix}"`,
  };
}

export function getCatalogPackImageByUrl(urlPath: string): { buffer: Buffer; etag: string } | null {
  const match = /^\/images\/products\/catalog\/([a-z0-9-]+)\/([a-z0-9._-]+)$/i.exec(urlPath);
  if (!match) return null;
  return getCatalogPackImage(match[1], match[2]);
}

export function writeSectorPack(
  sectorSlug: string,
  entries: Array<{ filename: string; buffer: Buffer; sha16: string }>
): { filePath: string; count: number; totalBytes: number } {
  const targetPath = resolvePackPath(sectorSlug);
  if (!targetPath) {
    throw new Error('INVALID_PACK_SLUG');
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const index: PackIndex = {};
  const chunks: Buffer[] = [];
  let offset = 0;

  for (const item of entries) {
    index[item.filename] = [offset, item.buffer.length, item.sha16];
    chunks.push(item.buffer);
    offset += item.buffer.length;
  }

  const headerBuf = Buffer.from(JSON.stringify(index), 'utf8');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(headerBuf.length, 0);

  const combined = Buffer.concat([lenBuf, headerBuf, ...chunks]);
  const tmpPath = `${targetPath}.tmp`;
  fs.writeFileSync(tmpPath, combined);
  fs.renameSync(tmpPath, targetPath);
  packCache.delete(sectorSlug);

  return { filePath: targetPath, count: entries.length, totalBytes: combined.length };
}

/**
 * Persistently adds or updates a single image inside a `.pack` file (e.g. `uploads.pack`)
 * so admin-uploaded and AI-approved product images survive snapshots and restarts.
 */
export function upsertCatalogPackImage(
  sectorSlug: string,
  filename: string,
  buffer: Buffer,
  sha16: string
): void {
  if (!SAFE_SEGMENT_RE.test(filename) || filename.includes('..')) {
    throw new Error('INVALID_FILENAME');
  }
  const existing = loadSectorPack(sectorSlug);
  const entries: Array<{ filename: string; buffer: Buffer; sha16: string }> = [];

  if (existing) {
    for (const [name, [relOffset, length, hashPrefix]] of Object.entries(existing.index)) {
      if (name === filename) continue;
      const start = existing.dataOffset + relOffset;
      const end = start + length;
      if (start >= existing.dataOffset && end <= existing.buffer.length && length > 0) {
        entries.push({
          filename: name,
          buffer: Buffer.from(existing.buffer.subarray(start, end)),
          sha16: hashPrefix,
        });
      }
    }
  }

  entries.push({ filename, buffer, sha16 });
  writeSectorPack(sectorSlug, entries);
}
