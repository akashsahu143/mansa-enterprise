import React, { useState, useEffect } from 'react';
import { X, Upload, Sparkles, Trash2, CheckCircle2, AlertCircle, RefreshCw, Image as ImageIcon, Link2 } from 'lucide-react';
import type { ProductItem } from '../../data/catalog';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useCatalog } from '../../context/CatalogContext';
import { isSafeAssetUrl } from '../../utils/catalogLogic';
import { SmartImage } from '../SmartImage';

interface ProductImageModalProps {
  product: ProductItem;
  sectorName: string;
  subcategoryName: string;
  initialTab?: 'upload' | 'link' | 'ai';
  onClose: () => void;
}

export function ProductImageModal({
  product,
  sectorName,
  subcategoryName,
  initialTab = 'upload',
  onClose,
}: ProductImageModalProps) {
  const { adminFetch, notify, authStatus } = useAdminAuth();
  const { refreshCatalog } = useCatalog();

  const [tab, setTab] = useState<'upload' | 'link' | 'ai'>(initialTab);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Upload tab state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadPreviewUrl, setUploadPreviewUrl] = useState<string>('');
  const [confirmRemove, setConfirmRemove] = useState(false);

  // Paste Image Link tab state
  const [imageLinkUrl, setImageLinkUrl] = useState<string>(
    product.image && product.image.startsWith('https://') ? product.image : ''
  );
  const [linkPreviewStatus, setLinkPreviewStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle');

  // AI tab state
  const [aiProductName, setAiProductName] = useState(product.name);
  const [aiPrompt, setAiPrompt] = useState(
    `${product.name} (${subcategoryName}) — clean institutional commercial product photograph on pure white background`
  );
  const [aiPreviewDataUrl, setAiPreviewDataUrl] = useState<string>('');
  const [aiModelUsed, setAiModelUsed] = useState<string>('');
  const [aiGenerating, setAiGenerating] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    return () => {
      if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
    };
  }, [uploadPreviewUrl]);

  const trimmedLinkUrl = imageLinkUrl.trim();
  const isValidLinkUrl = trimmedLinkUrl.length > 0 && isSafeAssetUrl(trimmedLinkUrl);

  useEffect(() => {
    if (!trimmedLinkUrl) {
      setLinkPreviewStatus('idle');
    } else if (!isValidLinkUrl) {
      setLinkPreviewStatus('error');
    } else {
      setLinkPreviewStatus('loading');
    }
  }, [trimmedLinkUrl, isValidLinkUrl]);

  const hasCurrentPhoto = Boolean(product.imageVerified && product.image);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please select a JPG, PNG, or WebP image file.');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setError('Image must be 6 MB or smaller.');
      return;
    }
    if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
    setSelectedFile(file);
    setUploadPreviewUrl(URL.createObjectURL(file));
  };

  const handlePublishUpload = async () => {
    if (!selectedFile) return;
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(
        `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
          product.subcategorySlug
        )}/${encodeURIComponent(product.slug)}/image`,
        {
          method: 'POST',
          headers: { 'Content-Type': selectedFile.type },
          body: selectedFile,
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to upload product image.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Published new image for "${product.name}".`);
      onClose();
    } catch {
      setError('Network error while uploading image.');
    } finally {
      setBusy(false);
    }
  };

  const handlePublishImageLink = async () => {
    if (!trimmedLinkUrl) {
      setError('Please paste a valid image URL first.');
      return;
    }
    if (!isSafeAssetUrl(trimmedLinkUrl)) {
      setError('Please enter a valid https:// image link or local /images/... path.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(
        `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
          product.subcategorySlug
        )}/${encodeURIComponent(product.slug)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            image: trimmedLinkUrl,
            imageSource: 'Admin Verified Image Link',
          }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to save image link.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Updated image link for "${product.name}".`);
      onClose();
    } catch {
      setError('Network error while saving image link.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveImage = async () => {
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(
        `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
          product.subcategorySlug
        )}/${encodeURIComponent(product.slug)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: '' }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to remove product image.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Removed image for "${product.name}".`);
      onClose();
    } catch {
      setError('Network error while removing image.');
    } finally {
      setBusy(false);
    }
  };

  const handleGenerateAiImage = async () => {
    if (!aiProductName.trim() && !aiPrompt.trim()) {
      setError('Please enter a product name or prompt before generating.');
      return;
    }
    setError('');
    setAiGenerating(true);
    try {
      const res = await adminFetch('/api/admin/ai/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: aiProductName.trim() || product.name,
          sectorName,
          subcategoryName,
          prompt: aiPrompt.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'AI image generation failed.');
        return;
      }
      setAiPreviewDataUrl(data.previewDataUrl || '');
      setAiModelUsed(data.modelUsed || 'OpenAI');
    } catch {
      setError('Network error while contacting AI image generation endpoint.');
    } finally {
      setAiGenerating(false);
    }
  };

  const handleApproveAiImage = async () => {
    if (!aiPreviewDataUrl) return;
    setError('');
    setBusy(true);
    try {
      const res = await adminFetch(
        `/api/admin/products/${encodeURIComponent(product.sectorSlug)}/${encodeURIComponent(
          product.subcategorySlug
        )}/${encodeURIComponent(product.slug)}/image/approve-ai`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageDataUrl: aiPreviewDataUrl }),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Failed to save approved AI image.');
        return;
      }
      await refreshCatalog();
      notify('ok', `Approved and published AI image for "${product.name}".`);
      onClose();
    } catch {
      setError('Network error while saving AI image.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-image-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#526074] truncate">
              {sectorName} / {subcategoryName}
            </p>
            <h2 id="product-image-modal-title" className="text-lg font-bold text-[#092D62] truncate">
              Manage Image: {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image manager"
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#092D62]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div role="tablist" aria-label="Image source options" className="px-5 pt-4 flex flex-wrap gap-1.5 border-b border-slate-200">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'upload'}
            onClick={() => {
              setTab('upload');
              setError('');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              tab === 'upload'
                ? 'border-[#092D62] text-[#092D62]'
                : 'border-transparent text-[#526074] hover:text-[#092D62]'
            }`}
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            Upload / Replace Image
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'link'}
            onClick={() => {
              setTab('link');
              setError('');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              tab === 'link'
                ? 'border-[#092D62] text-[#092D62]'
                : 'border-transparent text-[#526074] hover:text-[#092D62]'
            }`}
          >
            <Link2 className="w-4 h-4" aria-hidden="true" />
            Paste Image Link
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ai'}
            onClick={() => {
              setTab('ai');
              setError('');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              tab === 'ai'
                ? 'border-[#092D62] text-[#092D62]'
                : 'border-transparent text-[#526074] hover:text-[#092D62]'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            AI Image Generator
          </button>
        </div>

        <div className="p-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs sm:text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {tab === 'upload' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#526074] mb-1.5">Current Live Image</p>
                  <div className="aspect-[4/3] rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 flex items-center justify-center overflow-hidden">
                    <SmartImage
                      src={hasCurrentPhoto ? product.image : ''}
                      alt={product.name}
                      fallbackLabel={product.name}
                      categoryLabel={subcategoryName}
                      pendingVerification={!hasCurrentPhoto}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#526074] mb-1.5">New Image Preview</p>
                  <div className="aspect-[4/3] rounded-lg border border-dashed border-slate-300 bg-white p-3 flex items-center justify-center overflow-hidden">
                    {uploadPreviewUrl ? (
                      <img
                        src={uploadPreviewUrl}
                        alt={`Preview for ${product.name}`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="text-center text-xs text-[#526074] px-3">
                        <ImageIcon className="w-7 h-7 text-slate-400 mx-auto mb-1.5" aria-hidden="true" />
                        Choose a JPG, PNG, or WebP photo to preview before publishing.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="product-image-file-input"
                  className="block text-xs font-semibold text-[#202938] mb-1.5"
                >
                  Select Product Photograph (JPG, PNG, WebP · max 6 MB)
                </label>
                <input
                  id="product-image-file-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-[#202938] file:mr-3 file:py-2 file:px-3.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#092D62] file:text-white hover:file:bg-[#164E91] cursor-pointer border border-slate-300 rounded-md p-1.5"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {hasCurrentPhoto &&
                    (!confirmRemove ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => setConfirmRemove(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Remove Image
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleRemoveImage()}
                          className="px-3 py-2 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                        >
                          Confirm Remove
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRemove(false)}
                          className="px-2.5 py-2 rounded-md border border-slate-300 text-xs font-medium text-[#202938]"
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
                    type="button"
                    disabled={!selectedFile || busy}
                    onClick={() => void handlePublishUpload()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-50"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {busy ? 'Publishing...' : 'Save & Publish Image'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'link' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#526074] mb-1.5">Current Live Image</p>
                  <div className="aspect-[4/3] rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 flex items-center justify-center overflow-hidden">
                    <SmartImage
                      src={hasCurrentPhoto ? product.image : ''}
                      alt={product.name}
                      fallbackLabel={product.name}
                      categoryLabel={subcategoryName}
                      pendingVerification={!hasCurrentPhoto}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#526074] mb-1.5">Image Link Preview</p>
                  <div className="aspect-[4/3] rounded-lg border border-dashed border-slate-300 bg-white p-3 flex items-center justify-center overflow-hidden">
                    {isValidLinkUrl ? (
                      linkPreviewStatus === 'error' ? (
                        <div className="text-center text-xs text-red-700 px-3">
                          <AlertCircle className="w-6 h-6 text-red-500 mx-auto mb-1.5" aria-hidden="true" />
                          Could not load an image from this link. Please check that the URL points directly to an image file.
                        </div>
                      ) : (
                        <img
                          key={trimmedLinkUrl}
                          src={trimmedLinkUrl}
                          alt={`Link preview for ${product.name}`}
                          onLoad={() => setLinkPreviewStatus('loaded')}
                          onError={() => setLinkPreviewStatus('error')}
                          className="w-full h-full object-contain"
                        />
                      )
                    ) : (
                      <div className="text-center text-xs text-[#526074] px-3">
                        <Link2 className="w-7 h-7 text-slate-400 mx-auto mb-1.5" aria-hidden="true" />
                        Paste a direct <code className="font-mono">https://</code> image link below to preview it before saving.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="product-image-url-input"
                  className="block text-xs font-semibold text-[#202938] mb-1.5"
                >
                  Direct Image URL (<code className="font-mono">https://...</code> or <code className="font-mono">/images/...</code>)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="product-image-url-input"
                    type="url"
                    value={imageLinkUrl}
                    onChange={(e) => {
                      setImageLinkUrl(e.target.value);
                      setError('');
                    }}
                    placeholder="https://example.com/product-photo.jpg"
                    className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none focus:ring-2 focus:ring-[#164E91]/20"
                  />
                  {imageLinkUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageLinkUrl('');
                        setError('');
                      }}
                      className="px-3 py-2 rounded-md border border-slate-300 text-xs font-semibold text-[#526074] hover:bg-slate-50"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {trimmedLinkUrl && !isValidLinkUrl && (
                  <p className="mt-1.5 text-xs text-red-700">
                    Link must start with <code className="font-mono">https://</code> or <code className="font-mono">/images/</code>.
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {hasCurrentPhoto &&
                    (!confirmRemove ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => setConfirmRemove(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Remove Image
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleRemoveImage()}
                          className="px-3 py-2 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                        >
                          Confirm Remove
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRemove(false)}
                          className="px-2.5 py-2 rounded-md border border-slate-300 text-xs font-medium text-[#202938]"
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
                    type="button"
                    disabled={!isValidLinkUrl || busy}
                    onClick={() => void handlePublishImageLink()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-50"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {busy ? 'Publishing...' : 'Save & Publish Link'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'ai' && (
            <div className="space-y-4">
              {!authStatus?.aiImageConfigured && (
                <div className="rounded-md border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  Server OpenAI key (<code className="font-mono">OPENAI_API_KEY</code>) is not yet configured in
                  Settings &gt; Secrets. Once added on the server, this panel generates authentic studio product images
                  via OpenAI&apos;s Images API.
                </div>
              )}

              <div>
                <label htmlFor="ai-product-name" className="block text-xs font-semibold text-[#202938] mb-1">
                  Exact Product Name
                </label>
                <input
                  id="ai-product-name"
                  type="text"
                  value={aiProductName}
                  onChange={(e) => setAiProductName(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ai-image-prompt" className="block text-xs font-semibold text-[#202938] mb-1">
                  Product Image Prompt (describe exact product appearance, material, and angle)
                </label>
                <textarea
                  id="ai-image-prompt"
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#202938] focus:border-[#164E91] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={aiGenerating || busy}
                  onClick={() => void handleGenerateAiImage()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91] disabled:opacity-60"
                >
                  {aiGenerating ? (
                    <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  )}
                  {aiGenerating
                    ? 'Generating via OpenAI...'
                    : aiPreviewDataUrl
                    ? 'Regenerate Image'
                    : 'Generate Image with AI'}
                </button>
              </div>

              {aiPreviewDataUrl && (
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#526074]">
                    <span className="font-semibold text-[#092D62]">AI Generated Preview ({aiModelUsed})</span>
                    <span>Review accuracy before publishing</span>
                  </div>
                  <div className="aspect-[4/3] bg-white rounded-md border border-slate-200 p-3 flex items-center justify-center overflow-hidden">
                    <img
                      src={aiPreviewDataUrl}
                      alt={`AI generated preview for ${product.name}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={aiGenerating || busy}
                      onClick={() => void handleGenerateAiImage()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 bg-white text-xs font-semibold text-[#092D62] hover:bg-slate-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      Regenerate
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleApproveAiImage()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#168B58] text-white text-xs sm:text-sm font-semibold hover:bg-[#13794c] disabled:opacity-60"
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      {busy ? 'Saving...' : 'Approve & Publish to Live Site'}
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-md border border-slate-300 text-sm font-semibold text-[#202938] hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
