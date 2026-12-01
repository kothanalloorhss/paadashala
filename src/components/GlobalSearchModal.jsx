import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Layers, ArrowRight, Globe } from 'lucide-react';

export default function GlobalSearchModal({
  isOpen,
  onClose,
  catalog,
  onSelectResult,
  currentLang
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Flatten searchable chapters
  const allChapters = [];
  if (catalog?.classes && catalog?.subjects && catalog?.chapters) {
    catalog.classes.forEach(cls => {
      const subs = catalog.subjects[cls.id] || [];
      subs.forEach(sub => {
        const key = `${cls.id}_${sub.id}`;
        const chs = catalog.chapters[key] || [];
        chs.forEach(ch => {
          allChapters.push({
            chapter: ch,
            subject: sub,
            classObj: cls
          });
        });
      });
    });
  }

  const q = query.trim().toLowerCase();
  const results = q.length === 0
    ? allChapters.slice(0, 6)
    : allChapters.filter(item => {
        const text = [
          item.chapter.title,
          item.chapter.title_ml,
          item.chapter.description,
          item.chapter.description_ml,
          ...(item.chapter.topics || []),
          ...(item.chapter.topics_ml || []),
          item.subject.name,
          item.subject.name_ml,
          item.classObj.title,
          item.classObj.title_ml
        ].join(' ').toLowerCase();
        return text.includes(q);
      });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-20 px-3 sm:px-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn overscroll-contain safe-top safe-bottom"
      role="dialog"
      aria-modal="true"
      aria-label="Search all classroom notes"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[85dvh] bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Search Input */}
        <div className="p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 sm:gap-3">
          <Search className="w-5 h-5 text-indigo-500 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={currentLang === 'ml' ? 'വിഷയം, അധ്യായം അല്ലെങ്കിൽ ആശയം തിരയുക...' : 'Search by subject, chapter, or concept...'}
            className="w-full bg-transparent text-sm sm:text-base text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-2 py-1 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="p-3 sm:p-4 max-h-[65dvh] overflow-y-auto overscroll-contain space-y-2">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1">
            {q ? `Search Results (${results.length})` : 'Popular Chapters'}
          </div>

          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              No matching chapters found. Try searching with Malayalam or English terms.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onSelectResult(item.classObj.id, item.subject.id, item.chapter);
                  onClose();
                }}
                className="w-full text-left p-3.5 rounded-xl border border-transparent hover:border-indigo-500/40 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all flex items-center justify-between group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.classObj.title}
                    </span>
                    <span>•</span>
                    <span>{item.subject.name}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.chapter.title_ml && item.chapter.title_ml !== item.chapter.title
                      ? `${item.chapter.title} / ${item.chapter.title_ml}`
                      : item.chapter.title}
                  </h4>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {item.chapter.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-3">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
