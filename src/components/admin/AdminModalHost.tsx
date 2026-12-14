import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { ProductImageModal } from './ProductImageModal';
import { ProductEditorModal } from './ProductEditorModal';
import { SectorEditorModal } from './SectorEditorModal';
import { SubcategoryEditorModal } from './SubcategoryEditorModal';
import { BannerEditorModal } from './BannerEditorModal';
import { EnquiriesDrawerModal } from './EnquiriesDrawerModal';

export function AdminModalHost() {
  const { isAdmin, activeModal, closeModal, toast, clearToast } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 left-4 sm:left-6 z-50 max-w-md flex items-center gap-2.5 rounded-lg px-4 py-3 text-xs sm:text-sm font-medium shadow-lg border ${
            toast.type === 'ok'
              ? 'bg-[#092D62] text-white border-[#164E91]'
              : 'bg-red-700 text-white border-red-800'
          }`}
        >
          {toast.type === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-200 shrink-0" aria-hidden="true" />
          )}
          <span className="flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Dismiss notification"
            className="p-0.5 rounded hover:bg-white/15"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {isAdmin && activeModal?.type === 'product-image' && (
        <ProductImageModal
          product={activeModal.product}
          sectorName={activeModal.sectorName}
          subcategoryName={activeModal.subcategoryName}
          initialTab={activeModal.initialTab}
          onClose={closeModal}
        />
      )}

      {isAdmin && activeModal?.type === 'product-editor' && activeModal.mode === 'create' && (
        <ProductEditorModal
          mode="create"
          defaultSectorSlug={activeModal.defaultSectorSlug}
          defaultSubcategorySlug={activeModal.defaultSubcategorySlug}
          onClose={closeModal}
        />
      )}

      {isAdmin && activeModal?.type === 'product-editor' && activeModal.mode === 'edit' && (
        <ProductEditorModal
          mode="edit"
          product={activeModal.product}
          sectorName={activeModal.sectorName}
          subcategoryName={activeModal.subcategoryName}
          onClose={closeModal}
          onDeleted={(sectorSlug, subcategorySlug) => {
            if (location.pathname.startsWith('/products/')) {
              navigate(`/sectors/${sectorSlug}/${subcategorySlug}`);
            }
          }}
        />
      )}

      {isAdmin && activeModal?.type === 'sector-editor' && activeModal.mode === 'create' && (
        <SectorEditorModal mode="create" onClose={closeModal} />
      )}

      {isAdmin && activeModal?.type === 'sector-editor' && activeModal.mode === 'edit' && (
        <SectorEditorModal
          mode="edit"
          sector={activeModal.sector}
          onClose={closeModal}
          onDeleted={() => {
            if (location.pathname.startsWith(`/sectors/${activeModal.sector.slug}`)) {
              navigate('/sectors');
            }
          }}
        />
      )}

      {isAdmin && activeModal?.type === 'subcategory-editor' && activeModal.mode === 'create' && (
        <SubcategoryEditorModal
          mode="create"
          defaultSectorSlug={activeModal.defaultSectorSlug}
          onClose={closeModal}
        />
      )}

      {isAdmin && activeModal?.type === 'subcategory-editor' && activeModal.mode === 'edit' && (
        <SubcategoryEditorModal
          mode="edit"
          sector={activeModal.sector}
          subcategory={activeModal.subcategory}
          onClose={closeModal}
          onDeleted={(sectorSlug) => {
            if (
              location.pathname.startsWith(`/sectors/${sectorSlug}/${activeModal.subcategory.slug}`)
            ) {
              navigate(`/sectors/${sectorSlug}`);
            }
          }}
        />
      )}

      {isAdmin && activeModal?.type === 'banner-editor' && <BannerEditorModal onClose={closeModal} />}

      {isAdmin && activeModal?.type === 'enquiries' && <EnquiriesDrawerModal onClose={closeModal} />}
    </>
  );
}
