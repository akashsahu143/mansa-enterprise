import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';
import { readStore, writeStore } from './store.ts';

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours
const activeSessions = new Map<string, number>();

export function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const s = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, s, 64).toString('hex');
  return { salt: s, hash: derived };
}

export function verifyScryptHash(password: string, salt: string, expectedHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function verifyEnvPasscode(candidate: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

export function getAdminAuthStatus(): { needsSetup: boolean; envConfigured: boolean } {
  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPass.length > 0) {
    return { needsSetup: false, envConfigured: true };
  }
  const store = readStore();
  return { needsSetup: !store.adminCredential, envConfigured: false };
}

export function claimFirstRunAdmin(password: string): { ok: boolean; error?: string; token?: string } {
  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPass.length > 0) {
    return { ok: false, error: 'Admin passcode is configured via server environment variables.' };
  }
  const store = readStore();
  if (store.adminCredential) {
    return { ok: false, error: 'Admin access has already been set up. Please sign in.' };
  }
  if (!password || password.trim().length < 8) {
    return { ok: false, error: 'Please choose an admin password of at least 8 characters.' };
  }
  const { salt, hash } = hashPassword(password.trim());
  store.adminCredential = {
    salt,
    hash,
    claimedAt: new Date().toISOString(),
  };
  writeStore(store);
  const token = createSessionToken();
  return { ok: true, token };
}

export function authenticateAdmin(password: string): { ok: boolean; token?: string; error?: string } {
  const candidate = (password || '').trim();
  if (!candidate) {
    return { ok: false, error: 'Please enter the admin password.' };
  }

  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPass.length > 0) {
    if (verifyEnvPasscode(candidate, envPass)) {
      return { ok: true, token: createSessionToken() };
    }
    return { ok: false, error: 'Invalid admin credentials.' };
  }

  const store = readStore();
  if (!store.adminCredential) {
    return { ok: false, error: 'Admin access has not been set up yet.' };
  }
  if (verifyScryptHash(candidate, store.adminCredential.salt, store.adminCredential.hash)) {
    return { ok: true, token: createSessionToken() };
  }
  return { ok: false, error: 'Invalid admin credentials.' };
}

export function createSessionToken(): string {
  const nonce = crypto.randomBytes(24).toString('hex');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(nonce).digest('hex');
  const token = `${nonce}.${sig}`;
  activeSessions.set(token, Date.now() + SESSION_TTL_MS);
  return token;
}

export function revokeSessionToken(token: string): void {
  activeSessions.delete(token);
}

export function verifySessionToken(token: string): boolean {
  const expiresAt = activeSessions.get(token);
  if (!expiresAt) return false;
  if (Date.now() > expiresAt) {
    activeSessions.delete(token);
    return false;
  }
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(parts[0]).digest('hex');
  const a = Buffer.from(parts[1], 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isAdminRequest(req: Request): boolean {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  return verifySessionToken(token);
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = auth.slice(7).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}
