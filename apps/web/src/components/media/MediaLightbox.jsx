import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { buildCloudinaryImageUrl } from '@rds/shared';

export default function MediaLightbox({ items = [], activeIndex = null, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && items[activeIndex];

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen) return null;
  const current = items[activeIndex];
  const isVideo = current.resourceType === 'video';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project media viewer"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#17191D]/95 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between text-xs tracking-[0.14em] text-[#A7ADB4] uppercase">
          <span className="tabular-nums-engineering">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="focus-ring-brand inline-flex h-10 w-10 items-center justify-center border border-[#2E343E] text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden border border-[#2E343E] bg-black">
          {isVideo ? (
            <video
              src={current.secureUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[74vh] w-full object-contain"
            />
          ) : (
            <img
              src={buildCloudinaryImageUrl(current.secureUrl, { width: 1600 })}
              alt={current.altText || current.caption || 'Project photograph'}
              className="max-h-[74vh] w-auto object-contain"
            />
          )}

          {items.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous media"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                className="focus-ring-brand absolute left-3 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#17191D]/80 text-white transition hover:border-[#D4AF37]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next media"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="focus-ring-brand absolute right-3 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#17191D]/80 text-white transition hover:border-[#D4AF37]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          ) : null}
        </div>

        {current.caption || current.altText ? (
          <p className="mt-3 text-center text-sm text-[#A7ADB4]">
            {current.caption || current.altText}
          </p>
        ) : null}
      </div>
    </div>
  );
}
