import { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate?: (nextIndex: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onNavigate }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNavigate && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && onNavigate && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#061F45]/92 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/15 text-white max-w-6xl w-full mx-auto">
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-semibold truncate">{current.title}</h2>
          {current.subtitle && (
            <p className="text-xs sm:text-sm text-white/75 truncate">{current.subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            <span className="hidden sm:inline">{zoomed ? 'Reset Zoom' : 'Zoom'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex items-center justify-center overflow-auto my-4 max-w-6xl w-full mx-auto">
        {items.length > 1 && onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-2 z-10 p-2.5 rounded-full bg-white/90 text-[#092D62] shadow-md hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center justify-center p-2">
          <img
            src={current.src}
            alt={current.title}
            referrerPolicy="no-referrer"
            onClick={() => setZoomed((z) => !z)}
            className={`rounded-md bg-white shadow-2xl transition-transform duration-200 cursor-zoom-in ${
              zoomed
                ? 'max-h-none max-w-none w-[125%] sm:w-[140%] cursor-zoom-out'
                : 'max-h-[75vh] max-w-full object-contain'
            }`}
          />
        </div>

        {items.length > 1 && onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-2 z-10 p-2.5 rounded-full bg-white/90 text-[#092D62] shadow-md hover:bg-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {items.length > 1 && (
        <div className="text-center text-xs text-white/70 tabular-nums">
          {activeIndex + 1} / {items.length}
        </div>
      )}
    </div>
  );
}
