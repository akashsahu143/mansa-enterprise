import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Trash2, Upload } from 'lucide-react';
import type { Sector } from '../../data/catalog';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useCatalog } from '../../context/CatalogContext';

interface SectorEditorModalProps {
  mode: 'create' | 'edit';
  sector?: Sector;
  onClose: () => void;
  onDeleted?: () => void;
}

export function SectorEditorModal({ mode, sector, onClose, onDeleted }: SectorEditorModalProps) {
  const { adminFetch, notify } = useAdminAuth();
  const { refreshCatalog } = useCatalog();

  const [name, setName] = useState(sector?.name || '');
  const [shortName, setShortName] = useState(sector?.shortName || '');
  const [tagline, setTagline] = useState(sector?.tagline || '');
  const [description, setDescription] = useState(sector?.description || '');
  const [brandHighlight, setBrandHighlight] = useState(sector?.brandHighlight || '');
  const [heroImage, setHeroImage] = useState(sector?.heroImage || '');
  const [uploading, setUploading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please select a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setError('Image must be 6 MB or smaller.');
      return;
    }
    setUploading(true);
    try {
      const endpoint =
        mode === 'edit' && sector
          ? `/api/admin/sectors/${encodeURIComponent(sector.slug)}/image`
          : '/api/admin/uploads/image';
      const res = await adminFetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': file.type,
          'X-Asset-Name': name || 'sector',
        },
        body: file,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to upload sector image.');
        return;
      }
      setHeroImage(data.image);
      if (mode === 'edit') {
        await refreshCatalog();
        notify('ok', 'Sector hero image updated.');
      }
    } catch {
      setError('Network error while uploading sector image.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !description.trim()) {
      setError('Sector name and description are required.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'create') {
        const res = await adminFetch('/api/admin/sectors', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            shortName: shortName.trim() || name.trim(),
            tagline: tagline.trim(),
            description: description.trim(),
            brandHighlight: brandHighlight.trim(),
            heroImage: heroImage.trim(),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not create sector.');
          return;
        }
        await refreshCatalog();
        notify('ok', `Added new sector "${data.sector.name}".`);
        onClose();
      } else if (sector) {
        const res = await adminFetch(`/api/admin/sectors/${encodeURIComponent(sector.slug)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            shortName: shortName.trim() || name.trim(),
            tagline: tagline.trim(),
            description: description.trim(),
            brandHighlight: brandHighlight.trim(),
            ...(heroImage.trim() ? { heroImage: heroImage.trim() } : {}),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not update sector.');
          return;
        }
        await refreshCatalog();
        notify('ok', `Saved changes to "${name.trim()}".`);
        onClose();
      }
    } catch {
      setError('Network error while saving sector.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!sector) return;
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(`/api/admin/sectors/${encodeURIComponent(sector.slug)}`, {
        method: 'DELETE',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not delete sector.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Deleted sector "${sector.name}".`);
      onDeleted?.();
      onClose();
    } catch {
      setError('Network error while deleting sector.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sector-editor-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 id="sector-editor-title" className="text-lg font-bold text-[#092D62]">
            {mode === 'create' ? 'Add New Business Sector' : `Edit Sector: ${sector?.name}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sector editor"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="se-name" className="block text-xs font-semibold text-[#202938] mb-1">
                Full Sector Name *
              </label>
              <input
                id="se-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Renewable Energy & Power Systems"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="se-short" className="block text-xs font-semibold text-[#202938] mb-1">
                Short Navigation Name
              </label>
              <input
                id="se-short"
                type="text"
                value={shortName}
                onChange={(e) => setShortName(e.target.value)}
                placeholder="e.g., Renewable Energy"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="se-tagline" className="block text-xs font-semibold text-[#202938] mb-1">
              Tagline
            </label>
            <input
              id="se-tagline"
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Short 1-line summary shown in navigation menus"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="se-desc" className="block text-xs font-semibold text-[#202938] mb-1">
              Sector Description *
            </label>
            <textarea
              id="se-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="se-highlight" className="block text-xs font-semibold text-[#202938] mb-1">
              Brand / Institutional Highlight (optional)
            </label>
            <input
              id="se-highlight"
              type="text"
              value={brandHighlight}
              onChange={(e) => setBrandHighlight(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#092D62]">Sector Hero Image</span>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] cursor-pointer">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                {uploading ? 'Uploading...' : 'Upload Image'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={uploading}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    void handleImageUpload(f);
                  }}
                  className="sr-only"
                />
              </label>
            </div>
            {heroImage && (
              <div className="flex items-center gap-3 bg-[#F8FAFC] p-2 rounded border border-slate-200">
                <img src={heroImage} alt="Sector hero preview" className="w-20 h-14 object-contain bg-white rounded p-1" />
                <span className="text-xs text-[#526074] truncate">{heroImage}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              {mode === 'edit' &&
                sector &&
                (!confirmDelete ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Delete Sector
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleDelete()}
                      className="px-3 py-2 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2.5 py-2 rounded-md border border-slate-300 text-xs font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                ))}
            </div>

            <div className="flex items-center gap-2">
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
                {busy ? 'Saving...' : mode === 'create' ? 'Create Sector' : 'Save Sector'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
