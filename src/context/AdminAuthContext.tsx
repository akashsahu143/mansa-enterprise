import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Sector, Subcategory, ProductItem } from '../data/catalog';

export interface AdminAuthStatus {
  needsSetup: boolean;
  envConfigured: boolean;
  aiImageConfigured: boolean;
}

export type AdminModalState =
  | null
  | {
      type: 'product-image';
      product: ProductItem;
      sectorName: string;
      subcategoryName: string;
      initialTab?: 'upload' | 'link' | 'ai';
    }
  | {
      type: 'product-editor';
      mode: 'edit';
      product: ProductItem;
      sectorName: string;
      subcategoryName: string;
    }
  | {
      type: 'product-editor';
      mode: 'create';
      defaultSectorSlug?: string;
      defaultSubcategorySlug?: string;
    }
  | { type: 'sector-editor'; mode: 'create' }
  | { type: 'sector-editor'; mode: 'edit'; sector: Sector }
  | { type: 'subcategory-editor'; mode: 'create'; defaultSectorSlug?: string }
  | { type: 'subcategory-editor'; mode: 'edit'; sector: Sector; subcategory: Subcategory }
  | { type: 'banner-editor' }
  | { type: 'enquiries' };

export interface AdminToast {
  id: number;
  type: 'ok' | 'err';
  text: string;
}

interface AdminAuthContextValue {
  token: string | null;
  isAdmin: boolean;
  authStatus: AdminAuthStatus | null;
  activeModal: AdminModalState;
  toast: AdminToast | null;
  refreshAuthStatus: () => Promise<void>;
  login: (password: string) => Promise<{ ok: boolean; error?: string }>;
  setup: (password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  adminFetch: (input: string, init?: RequestInit) => Promise<Response>;
  openModal: (modal: AdminModalState) => void;
  closeModal: () => void;
  notify: (type: 'ok' | 'err', text: string) => void;
  clearToast: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue>({
  token: null,
  isAdmin: false,
  authStatus: null,
  activeModal: null,
  toast: null,
  refreshAuthStatus: async () => {},
  login: async () => ({ ok: false }),
  setup: async () => ({ ok: false }),
  logout: async () => {},
  adminFetch: async () => new Response(null, { status: 401 }),
  openModal: () => {},
  closeModal: () => {},
  notify: () => {},
  clearToast: () => {},
});

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  // Security rule: keep admin Bearer token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [activeModal, setActiveModal] = useState<AdminModalState>(null);
  const [toast, setToast] = useState<AdminToast | null>(null);

  const refreshAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/status');
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as AdminAuthStatus;
        setAuthStatus(data);
      } else {
        setAuthStatus({ needsSetup: false, envConfigured: false, aiImageConfigured: false });
      }
    } catch {
      setAuthStatus({ needsSetup: false, envConfigured: false, aiImageConfigured: false });
    }
  }, []);

  useEffect(() => {
    void refreshAuthStatus();
  }, [refreshAuthStatus]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const notify = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const login = useCallback(async (password: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        return { ok: false, error: data.error || 'Authentication failed.' };
      }
      setToken(data.token);
      setAuthStatus((prev) => ({
        needsSetup: false,
        envConfigured: prev?.envConfigured ?? false,
        aiImageConfigured: Boolean(data.aiImageConfigured),
      }));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to reach authentication server.' };
    }
  }, []);

  const setup = useCallback(async (password: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        return { ok: false, error: data.error || 'Admin setup failed.' };
      }
      setToken(data.token);
      setAuthStatus({
        needsSetup: false,
        envConfigured: false,
        aiImageConfigured: Boolean(data.aiImageConfigured),
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to reach authentication server.' };
    }
  }, []);

  const logout = useCallback(async () => {
    const current = token;
    setToken(null);
    setActiveModal(null);
    if (current) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${current}` },
      }).catch(() => {});
    }
    notify('ok', 'Signed out of Administrator Mode.');
  }, [token, notify]);

  const adminFetch = useCallback(
    async (input: string, init: RequestInit = {}): Promise<Response> => {
      const headers = new Headers(init.headers);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      const res = await fetch(input, { ...init, headers });
      if (res.status === 401) {
        setToken(null);
        setActiveModal(null);
        notify('err', 'Admin session expired. Please sign in again.');
      }
      return res;
    },
    [token, notify]
  );

  const openModal = useCallback((modal: AdminModalState) => {
    setActiveModal(modal);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        token,
        isAdmin: Boolean(token),
        authStatus,
        activeModal,
        toast,
        refreshAuthStatus,
        login,
        setup,
        logout,
        adminFetch,
        openModal,
        closeModal,
        notify,
        clearToast,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
