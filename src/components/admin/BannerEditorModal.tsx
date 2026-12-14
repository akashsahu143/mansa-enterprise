import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useCatalog } from '../../context/CatalogContext';

export function BannerEditorModal({ onClose }: { onClose: () => void }) {
  const { adminFetch, notify } = useAdminAuth();
  const { banner, refreshCatalog } = useCatalog();

  const [announcement, setAnnouncement] = useState(banner.announcement);
  const [headline, setHeadline] = useState(banner.headline);
  const [supportingText, setSupportingText] = useState(banner.supportingText);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch('/api/admin/banner', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          announcement: announcement.trim(),
          headline: headline.trim(),
          supportingText: supportingText.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not update homepage banner.');
        return;
      }
      await refreshCatalog();
      notify('ok', 'Homepage banner updated live.');
      onClose();
    } catch {
      setError('Network error while saving banner.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="banner-editor-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 id="banner-editor-title" className="text-lg font-bold text-[#092D62]">
            Edit Homepage Hero Banner
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close banner editor"
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#092D62]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="bn-ann" className="block text-xs font-semibold text-[#202938] mb-1">
              Top Announcement Line
            </label>
            <input
              id="bn-ann"
              type="text"
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bn-head" className="block text-xs font-semibold text-[#202938] mb-1">
              Hero Headline *
            </label>
            <input
              id="bn-head"
              type="text"
              required
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bn-sub" className="block text-xs font-semibold text-[#202938] mb-1">
              Supporting Text *
            </label>
            <textarea
              id="bn-sub"
              rows={3}
              required
              value={supportingText}
              onChange={(e) => setSupportingText(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md border border-slate-300 text-sm font-semibold text-[#202938] hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              {busy ? 'Saving...' : 'Save Banner'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
