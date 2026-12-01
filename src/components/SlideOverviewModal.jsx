import React, { useEffect, useRef } from 'react';
import { X, Layers } from 'lucide-react';

export default function SlideOverviewModal({
  isOpen,
  onClose,
  slides,
  currentSlideIndex,
  onSelectSlide,
  currentLang
}) {
  const modalRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn overscroll-contain safe-top safe-bottom"
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[85dvh] bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 id="overview-modal-title" className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                {currentLang === 'ml' ? 'സ്ലൈഡ് സൂചിക (Slide Overview)' : 'Slide Overview & Navigation'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {currentLang === 'ml' ? 'ഏതെങ്കിലും സ്ലൈഡിലേക്ക് നേരിട്ട് പോകാൻ ടാപ്പ് ചെയ്യുക' : 'Tap or click any slide card to jump directly to it'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center shrink-0"
            aria-label="Close slide overview"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Slides Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {slides.map((s, idx) => {
            const isCurrent = idx === currentSlideIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                className={`text-left p-4 rounded-2xl border transition-all duration-150 flex flex-col justify-between h-36 ${
                  isCurrent
                    ? 'border-indigo-600 dark:border-indigo-400 ring-2 ring-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                      isCurrent
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}>
                      #{idx + 1}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        Active
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2">
                    {s.title}
                  </h4>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2 italic">
                  {s.rawContent.slice(0, 70)}...
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
