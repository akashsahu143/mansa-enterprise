import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Trash2, Upload } from 'lucide-react';
import type { Sector, Subcategory } from '../../data/catalog';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useCatalog } from '../../context/CatalogContext';

interface SubcategoryEditorModalProps {
  mode: 'create' | 'edit';
  sector?: Sector;
  subcategory?: Subcategory;
  defaultSectorSlug?: string;
  onClose: () => void;
  onDeleted?: (sectorSlug: string) => void;
}

export function SubcategoryEditorModal({
  mode,
  sector,
  subcategory,
  defaultSectorSlug,
  onClose,
  onDeleted,
}: SubcategoryEditorModalProps) {
  const { adminFetch, notify } = useAdminAuth();
  const { sectors, refreshCatalog } = useCatalog();

  const [sectorSlug, setSectorSlug] = useState(
    defaultSectorSlug || sector?.slug || sectors[0]?.slug || ''
  );
  const [name, setName] = useState(subcategory?.name || '');
  const [description, setDescription] = useState(subcategory?.description || '');
  const [image, setImage] = useState(subcategory?.image || '');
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
        mode === 'edit' && sector && subcategory
          ? `/api/admin/sectors/${encodeURIComponent(sector.slug)}/subcategories/${encodeURIComponent(
              subcategory.slug
            )}/image`
          : '/api/admin/uploads/image';
      const res = await adminFetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': file.type,
          'X-Asset-Name': name || 'category',
        },
        body: file,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to upload category image.');
        return;
      }
      setImage(data.image);
      if (mode === 'edit') {
        await refreshCatalog();
        notify('ok', 'Category image updated.');
      }
    } catch {
      setError('Network error while uploading category image.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Category name is required.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'create') {
        const res = await adminFetch(`/api/admin/sectors/${encodeURIComponent(sectorSlug)}/subcategories`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            description: description.trim(),
            image: image.trim(),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not create category.');
          return;
        }
        await refreshCatalog();
        notify('ok', `Added category "${data.subcategory.name}".`);
        onClose();
      } else if (sector && subcategory) {
        const res = await adminFetch(
          `/api/admin/sectors/${encodeURIComponent(sector.slug)}/subcategories/${encodeURIComponent(
            subcategory.slug
          )}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: name.trim(),
              description: description.trim(),
              ...(image.trim() ? { image: image.trim() } : {}),
            }),
          }
        );
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not update category.');
          return;
        }
        await refreshCatalog();
        notify('ok', `Saved changes to "${name.trim()}".`);
        onClose();
      }
    } catch {
      setError('Network error while saving category.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!sector || !subcategory) return;
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(
        `/api/admin/sectors/${encodeURIComponent(sector.slug)}/subcategories/${encodeURIComponent(
          subcategory.slug
        )}`,
        { method: 'DELETE' }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not delete category.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Deleted category "${subcategory.name}".`);
      onDeleted?.(sector.slug);
      onClose();
    } catch {
      setError('Network error while deleting category.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sub-editor-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 id="sub-editor-title" className="text-lg font-bold text-[#092D62]">
            {mode === 'create' ? 'Add New Category / Catalog' : `Edit Category: ${subcategory?.name}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close category editor"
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

          {mode === 'create' && (
            <div>
              <label htmlFor="sub-sector" className="block text-xs font-semibold text-[#202938] mb-1">
                Parent Sector *
              </label>
              <select
                id="sub-sector"
                value={sectorSlug}
                onChange={(e) => setSectorSlug(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {sectors.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="sub-name" className="block text-xs font-semibold text-[#202938] mb-1">
              Category / Subcategory Name *
            </label>
            <input
              id="sub-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Smart Classroom & Digital Boards"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="sub-desc" className="block text-xs font-semibold text-[#202938] mb-1">
              Category Description
            </label>
            <textarea
              id="sub-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#092D62]">Category Cover Image</span>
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
            {image && (
              <div className="flex items-center gap-3 bg-[#F8FAFC] p-2 rounded border border-slate-200">
                <img src={image} alt="Category preview" className="w-20 h-14 object-contain bg-white rounded p-1" />
                <span className="text-xs text-[#526074] truncate">{image}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              {mode === 'edit' &&
                sector &&
                subcategory &&
                (!confirmDelete ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Delete Category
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
                {busy ? 'Saving...' : mode === 'create' ? 'Create Category' : 'Save Category'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
