import { useEffect, useRef, useState } from 'react';
import { Camera, Package } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  categoryLabel?: string;
  pendingVerification?: boolean;
  priority?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-contain',
  fallbackLabel,
  categoryLabel,
  pendingVerification = false,
  priority = false,
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setFailed(false);
    setRetryCount(0);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed || !src) {
    const showPendingState = pendingVerification || !src;
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center rounded-md bg-[#F8FAFC] border border-dashed border-slate-200 text-[#526074] px-5 py-4 text-center select-none"
        role="img"
        aria-label={
          showPendingState
            ? `${fallbackLabel || alt} — Official product photograph pending verification`
            : alt
        }
      >
        <div className="w-10 h-10 rounded-md bg-white border border-slate-200 flex items-center justify-center mb-2.5 shrink-0">
          {showPendingState ? (
            <Camera className="w-5 h-5 text-[#164E91]/65" aria-hidden="true" />
          ) : (
            <Package className="w-5 h-5 text-[#164E91]/65" aria-hidden="true" />
          )}
        </div>
        <span className="text-xs sm:text-sm font-semibold text-[#092D62] line-clamp-2 max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
        {categoryLabel && (
          <span className="mt-1 text-[11px] text-[#526074] line-clamp-1 max-w-[26ch]">
            {categoryLabel}
          </span>
        )}
        <span className="mt-2 text-[11px] font-medium text-[#526074]/90">
          {showPendingState ? 'Official Photo Pending Verification' : 'Image Unavailable'}
        </span>
      </div>
    );
  }

  const resolvedSrc =
    retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryCount}` : src;

  return (
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (retryCount < 1) {
          setRetryCount((c) => c + 1);
        } else {
          setFailed(true);
        }
      }}
      className={`${className} ${loaded ? '' : 'bg-slate-100/70'}`}
    />
  );
}
