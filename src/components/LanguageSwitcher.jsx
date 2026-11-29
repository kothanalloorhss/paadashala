import React from 'react';
import { Languages } from 'lucide-react';

export default function LanguageSwitcher({ currentLang, onToggle, variant = 'default' }) {
  const isMl = currentLang === 'ml';

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={() => onToggle(isMl ? 'en' : 'ml')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 bg-white/90 dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm"
        title="Switch Medium (മലയാളം / English)"
        aria-label={`Switch to ${isMl ? 'English' : 'Malayalam'} medium`}
      >
        <Languages className="w-3.5 h-3.5 text-indigo-500" />
        <span className={isMl ? 'font-bold text-indigo-600 dark:text-indigo-400' : 'text-slate-500'}>മല</span>
        <span className="text-slate-300">/</span>
        <span className={!isMl ? 'font-bold text-indigo-600 dark:text-indigo-400' : 'text-slate-500'}>EN</span>
      </button>
    );
  }

  return (
    <div 
      role="group" 
      aria-label="Language and Medium Selector" 
      className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 shadow-inner"
    >
      <button
        type="button"
        onClick={() => onToggle('ml')}
        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
          isMl
            ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
        aria-pressed={isMl}
      >
        <span>മലയാളം</span>
        <span className="text-[10px] uppercase tracking-wider px-1 py-0.2 bg-indigo-50 dark:bg-indigo-800/50 text-indigo-600 dark:text-indigo-200 rounded">ML</span>
      </button>

      <button
        type="button"
        onClick={() => onToggle('en')}
        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
          !isMl
            ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
        aria-pressed={!isMl}
      >
        <span>English</span>
        <span className="text-[10px] uppercase tracking-wider px-1 py-0.2 bg-indigo-50 dark:bg-indigo-800/50 text-indigo-600 dark:text-indigo-200 rounded">EN</span>
      </button>
    </div>
  );
}
