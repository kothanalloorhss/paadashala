import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items, onNavigate }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6 overflow-x-auto py-1">
      <ol className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center space-x-2">
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              {isLast ? (
                <span className="font-semibold text-slate-800 dark:text-slate-100 truncate max-w-xs sm:max-w-md" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate(item.target, item.payload)}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors truncate max-w-[140px] sm:max-w-xs"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
