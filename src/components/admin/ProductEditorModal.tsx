import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Upload,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import type { ProductItem, ProductSpecification } from '../../data/catalog';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useCatalog } from '../../context/CatalogContext';

interface ProductEditorModalProps {
  mode: 'create' | 'edit';
  product?: ProductItem;
  sectorName?: string;
  subcategoryName?: string;
  defaultSectorSlug?: string;
  defaultSubcategorySlug?: string;
  onClose: () => void;
  onDeleted?: (sectorSlug: string, subcategorySlug: string) => void;
}

export function ProductEditorModal({
  mode,
  product,
  defaultSectorSlug,
  defaultSubcategorySlug,
  onClose,
  onDeleted,
}: ProductEditorModalProps) {
  const { adminFetch, notify } = useAdminAuth();
  const { sectors, refreshCatalog } = useCatalog();

  const initialSector = defaultSectorSlug || product?.sectorSlug || sectors[0]?.slug || '';
  const initialSectorObj = sectors.find((s) => s.slug === initialSector);
  const initialSub =
    defaultSubcategorySlug || product?.subcategorySlug || initialSectorObj?.subcategories[0]?.slug || '';

  const [sectorSlug, setSectorSlug] = useState(initialSector);
  const [subcategorySlug, setSubcategorySlug] = useState(initialSub);
  const [name, setName] = useState(product?.name || '');
  const [shortDescription, setShortDescription] = useState(product?.shortDescription || '');
  const [description, setDescription] = useState(product?.description || '');
  const [brandNote, setBrandNote] = useState(product?.brandNote || '');
  const [published, setPublished] = useState(product?.published !== false);

  const [specs, setSpecs] = useState<ProductSpecification[]>(
    product?.specifications && product.specifications.length > 0 ? product.specifications : []
  );
  const [features, setFeatures] = useState<string[]>(
    product?.features && product.features.length > 0 ? product.features : []
  );

  // Create-mode optional image state
  const [imageUrl, setImageUrl] = useState(product?.image || '');
  const [imageSource, setImageSource] = useState(product?.imageSource || 'Admin Verified Upload');
  const [uploadingImg, setUploadingImg] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiPreviewUrl, setAiPreviewUrl] = useState('');

  const [previewMode, setPreviewMode] = useState(false);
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

  const currentSectorObj = sectors.find((s) => s.slug === sectorSlug);
  const currentSubObj = currentSectorObj?.subcategories.find((sc) => sc.slug === subcategorySlug);

  const handleCreateImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setError('Image must be 6 MB or smaller.');
      return;
    }
    setUploadingImg(true);
    try {
      const res = await adminFetch('/api/admin/uploads/image', {
        method: 'POST',
        headers: {
          'Content-Type': file.type,
          'X-Asset-Name': name || 'product',
        },
        body: file,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Image upload failed.');
        return;
      }
      setImageUrl(data.image);
      setImageSource('Official Admin Photo Upload');
      setAiPreviewUrl('');
    } catch {
      setError('Network error while uploading image.');
    } finally {
      setUploadingImg(false);
    }
  };

  const handleGenerateAiForNew = async () => {
    if (!name.trim()) {
      setError('Enter the product name first so OpenAI generates the exact product image.');
      return;
    }
    setError('');
    setAiGenerating(true);
    try {
      const res = await adminFetch('/api/admin/ai/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: name.trim(),
          sectorName: currentSectorObj?.name || '',
          subcategoryName: currentSubObj?.name || '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'AI image generation failed.');
        return;
      }
      setAiPreviewUrl(data.previewDataUrl || '');
    } catch {
      setError('Unable to reach AI image generation endpoint.');
    } finally {
      setAiGenerating(false);
    }
  };

  const handleApproveAiForNew = async () => {
    if (!aiPreviewUrl) return;
    setError('');
    setUploadingImg(true);
    try {
      const res = await adminFetch('/api/admin/uploads/approve-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageDataUrl: aiPreviewUrl, name: name.trim() || 'product' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to save AI image.');
        return;
      }
      setImageUrl(data.image);
      setImageSource('AI Studio Product Photo (Admin Approved)');
      setAiPreviewUrl('');
    } catch {
      setError('Network error while approving AI image.');
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }

    const cleanSpecs = specs
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
      .filter((s) => s.label && s.value);
    const cleanFeatures = features.map((f) => f.trim()).filter(Boolean);

    setBusy(true);
    try {
      if (mode === 'create') {
        if (!sectorSlug || !subcategorySlug) {
          setError('Please select a sector and category (create a category first if the sector is empty).');
          setBusy(false);
          return;
        }
        const res = await adminFetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sectorSlug,
            subcategorySlug,
            name: name.trim(),
            shortDescription: shortDescription.trim(),
            description: description.trim(),
            brandNote: brandNote.trim(),
            specifications: cleanSpecs,
            features: cleanFeatures,
            published,
            image: imageUrl.trim(),
            imageSource,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not create product.');
          return;
        }
        await refreshCatalog();
        notify('ok', `Added "${data.product.name}" to the catalogue.`);
        onClose();
      } else if (product) {
        const res = await adminFetch(
          `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
            product.subcategorySlug
          )}/${encodeURIComponent(product.slug)}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: name.trim(),
              shortDescription: shortDescription.trim(),
              description: description.trim(),
              brandNote: brandNote.trim(),
              specifications: cleanSpecs,
              features: cleanFeatures,
              published,
            }),
          }
        );
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || 'Could not save product changes.');
          return;
        }
        await refreshCatalog();
        notify('ok', `Saved updates for "${name.trim()}".`);
        onClose();
      }
    } catch {
      setError('Network error while saving product.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!product) return;
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(
        `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
          product.subcategorySlug
        )}/${encodeURIComponent(product.slug)}`,
        { method: 'DELETE' }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Could not delete product.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Deleted product "${product.name}".`);
      onDeleted?.(product.sectorSlug, product.subcategorySlug);
      onClose();
    } catch {
      setError('Network error while deleting product.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-editor-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 sticky top-0 bg-white z-10">
          <h2 id="product-editor-modal-title" className="text-lg font-bold text-[#092D62]">
            {mode === 'create' ? 'Add New Product' : `Edit Product: ${product?.name}`}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 text-xs font-semibold text-[#092D62] hover:bg-slate-50"
            >
              {previewMode ? <EyeOff className="w-3.5 h-3.5" aria-hidden="true" /> : <Eye className="w-3.5 h-3.5" aria-hidden="true" />}
              {previewMode ? 'Back to Edit' : 'Preview Changes'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product editor"
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#092D62]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {previewMode ? (
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#164E91]">
                  {currentSectorObj?.name} / {currentSubObj?.name}
                </span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    published ? 'bg-[#E8F6EF] text-[#168B58]' : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {published ? 'Published (Public)' : 'Unpublished (Admin Only)'}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#092D62]">{name || 'Untitled Product'}</h3>
              {brandNote && <p className="text-sm font-semibold text-[#168B58]">Brand: {brandNote}</p>}
              <p className="text-sm text-[#526074] italic">{shortDescription || 'No short summary entered.'}</p>
              <p className="text-sm text-[#202938] leading-relaxed">
                {description || 'No detailed description entered.'}
              </p>
              {specs.filter((s) => s.label && s.value).length > 0 && (
                <div className="bg-white rounded-md border border-slate-200 p-4">
                  <h4 className="text-xs font-bold text-[#092D62] mb-2">Technical Specifications</h4>
                  <dl className="divide-y divide-slate-100 text-xs">
                    {specs
                      .filter((s) => s.label && s.value)
                      .map((s, i) => (
                        <div key={i} className="py-1.5 flex justify-between gap-4">
                          <dt className="text-[#526074]">{s.label}</dt>
                          <dd className="font-medium text-[#202938] text-right">{s.value}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              )}
              {features.filter(Boolean).length > 0 && (
                <div className="bg-white rounded-md border border-slate-200 p-4">
                  <h4 className="text-xs font-bold text-[#092D62] mb-2">Key Features</h4>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-[#202938]">
                    {features.filter(Boolean).map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <>
              {mode === 'create' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pe-sector" className="block text-xs font-semibold text-[#202938] mb-1">
                      Target Sector *
                    </label>
                    <select
                      id="pe-sector"
                      value={sectorSlug}
                      onChange={(e) => {
                        const nextSlug = e.target.value;
                        setSectorSlug(nextSlug);
                        const found = sectors.find((s) => s.slug === nextSlug);
                        setSubcategorySlug(found?.subcategories[0]?.slug || '');
                      }}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {sectors.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pe-sub" className="block text-xs font-semibold text-[#202938] mb-1">
                      Product Category *
                    </label>
                    <select
                      id="pe-sub"
                      value={subcategorySlug}
                      onChange={(e) => setSubcategorySlug(e.target.value)}
                      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {(currentSectorObj?.subcategories || []).length === 0 ? (
                        <option value="">No categories yet — add one first</option>
                      ) : (
                        (currentSectorObj?.subcategories || []).map((sc) => (
                          <option key={sc.slug} value={sc.slug}>
                            {sc.name}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="pe-name" className="block text-xs font-semibold text-[#202938] mb-1">
                    Product Name *
                  </label>
                  <input
                    id="pe-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Heavy-Duty Auditorium Chairs"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="pe-brand" className="block text-xs font-semibold text-[#202938] mb-1">
                    Brand Note (optional)
                  </label>
                  <input
                    id="pe-brand"
                    type="text"
                    value={brandNote}
                    onChange={(e) => setBrandNote(e.target.value)}
                    placeholder="e.g., TEXON"
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pe-short" className="block text-xs font-semibold text-[#202938] mb-1">
                  Short Description (shown on product cards)
                </label>
                <input
                  id="pe-short"
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Concise summary for catalogue listings"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="pe-desc" className="block text-xs font-semibold text-[#202938] mb-1">
                  Detailed Product Description
                </label>
                <textarea
                  id="pe-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Full institutional product details, materials, and supply capability..."
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              {/* Technical Specifications */}
              <div className="rounded-lg border border-slate-200 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#092D62]">Specifications</span>
                  <button
                    type="button"
                    onClick={() => setSpecs((prev) => [...prev, { label: '', value: '' }])}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#164E91] hover:text-[#092D62]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Specification
                  </button>
                </div>
                {specs.length === 0 ? (
                  <p className="text-xs text-[#526074]">No custom specifications added yet.</p>
                ) : (
                  <div className="space-y-2">
                    {specs.map((row, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          aria-label={`Specification label ${idx + 1}`}
                          placeholder="Attribute (e.g., Frame Material)"
                          value={row.label}
                          onChange={(e) =>
                            setSpecs((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item))
                            )
                          }
                          className="col-span-5 rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          aria-label={`Specification value ${idx + 1}`}
                          placeholder="Value (e.g., Powder-coated CRCA Steel)"
                          value={row.value}
                          onChange={(e) =>
                            setSpecs((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item))
                            )
                          }
                          className="col-span-6 rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          aria-label={`Remove specification ${idx + 1}`}
                          onClick={() => setSpecs((prev) => prev.filter((_, i) => i !== idx))}
                          className="col-span-1 p-1.5 text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Key Features */}
              <div className="rounded-lg border border-slate-200 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#092D62]">Key Features</span>
                  <button
                    type="button"
                    onClick={() => setFeatures((prev) => [...prev, ''])}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#164E91] hover:text-[#092D62]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add Feature
                  </button>
                </div>
                {features.length === 0 ? (
                  <p className="text-xs text-[#526074]">No custom features added yet.</p>
                ) : (
                  <div className="space-y-2">
                    {features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          aria-label={`Feature ${idx + 1}`}
                          placeholder="e.g., Ergonomic backrest with anti-rust powder coating"
                          value={feat}
                          onChange={(e) =>
                            setFeatures((prev) => prev.map((item, i) => (i === idx ? e.target.value : item)))
                          }
                          className="flex-1 rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          aria-label={`Remove feature ${idx + 1}`}
                          onClick={() => setFeatures((prev) => prev.filter((_, i) => i !== idx))}
                          className="p-1.5 text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Optional Image Upload / AI Generate when creating a new product */}
              {mode === 'create' && (
                <div className="rounded-lg border border-slate-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#092D62]">Product Image (Optional)</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#092D62] text-white text-xs font-semibold hover:bg-[#164E91] cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        {uploadingImg ? 'Uploading...' : 'Upload Photo'}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          disabled={uploadingImg}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            void handleCreateImageUpload(f);
                          }}
                          className="sr-only"
                        />
                      </label>
                      <button
                        type="button"
                        disabled={aiGenerating || uploadingImg}
                        onClick={() => void handleGenerateAiForNew()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#092D62] text-[#092D62] text-xs font-semibold hover:bg-[#F4F6F9] disabled:opacity-50"
                      >
                        {aiGenerating ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        Generate Image with AI
                      </button>
                    </div>
                  </div>

                  {aiPreviewUrl && (
                    <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3 space-y-2">
                      <img src={aiPreviewUrl} alt="AI Preview" className="h-40 mx-auto object-contain bg-white rounded p-2" />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setAiPreviewUrl('')}
                          className="px-3 py-1 rounded border border-slate-300 text-xs font-medium"
                        >
                          Discard
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleApproveAiForNew()}
                          className="px-3 py-1 rounded bg-[#168B58] text-white text-xs font-semibold"
                        >
                          Use This AI Image
                        </button>
                      </div>
                    </div>
                  )}

                  {imageUrl && (
                    <div className="flex items-center gap-3 bg-[#F8FAFC] rounded-md p-2.5 border border-slate-200">
                      <img src={imageUrl} alt="Uploaded preview" className="w-16 h-12 object-contain bg-white rounded border border-slate-200 p-1" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#168B58]">Image ready</p>
                        <p className="text-[11px] text-[#526074] truncate">{imageUrl}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setImageUrl('')}
                        className="text-xs text-red-600 font-semibold hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Publish / Unpublish Control */}
              <label className="flex items-center gap-2.5 text-sm text-[#202938] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-[#092D62] focus:ring-[#164E91]"
                />
                <span className="font-medium">
                  Publish product on the public website{' '}
                  <span className="text-xs text-[#526074]">(uncheck to keep hidden from normal visitors)</span>
                </span>
              </label>
            </>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              {mode === 'edit' &&
                product &&
                (!confirmDelete ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Delete Product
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
                {busy ? 'Saving...' : mode === 'create' ? 'Create Product' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
