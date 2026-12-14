import { Plus, Layers, FolderPlus, Inbox, LayoutTemplate, LogOut, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export function AdminTopBar() {
  const { isAdmin, openModal, logout } = useAdminAuth();

  if (!isAdmin) return null;

  return (
    <div
      role="region"
      aria-label="Administrator Editing Controls"
      className="bg-[#061E42] text-white border-b border-white/15 text-xs"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-[#86EFAC] shrink-0">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Admin Editing Mode</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => openModal({ type: 'product-editor', mode: 'create' })}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#168B58] hover:bg-[#13794c] text-white font-semibold transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Product
          </button>
          <button
            type="button"
            onClick={() => openModal({ type: 'subcategory-editor', mode: 'create' })}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors whitespace-nowrap"
          >
            <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Category
          </button>
          <button
            type="button"
            onClick={() => openModal({ type: 'sector-editor', mode: 'create' })}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors whitespace-nowrap"
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            Add Sector
          </button>
          <button
            type="button"
            onClick={() => openModal({ type: 'banner-editor' })}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors whitespace-nowrap"
          >
            <LayoutTemplate className="w-3.5 h-3.5" aria-hidden="true" />
            Edit Banner
          </button>
          <button
            type="button"
            onClick={() => openModal({ type: 'enquiries' })}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors whitespace-nowrap"
          >
            <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
            Enquiries
          </button>
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-white/25 hover:bg-white/15 text-white font-medium transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
