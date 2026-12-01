import React from 'react';
import {
  BookOpen,
  Search,
  Sparkles,
  Moon,
  Sun,
  Presentation,
  ExternalLink,
  MessageCircle,
  FilePlus2,
  RotateCw,
  WifiOff
} from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

// WhatsApp Contributor Link (Placeholder for easy user replacement)
export const WHATSAPP_CONTACT_URL = "https://wa.me/YOUR_NUMBER?text=Hi%20Padashala%20Team,%20I%20am%20a%20teacher/contributor%20and%20would%20like%20to%20share%20notes%20or%20collaborate%20on%20classroom%20slides!";

function GithubIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function Navbar({
  currentLang,
  onToggleLang,
  onOpenSearch,
  onOpenPasteAndPresent,
  darkMode,
  onToggleDarkMode,
  onGoHome,
  onRefreshContent,
  isRefreshing,
  isOffline
}) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 transition-colors safe-top">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-3">
        
        {/* Left: Branding */}
        <button
          type="button"
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none text-left min-w-0"
          onClick={onGoHome}
          aria-label="Go to Padashala Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 ring-2 ring-indigo-500/20 shrink-0">
            <Presentation className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight truncate">
                {currentLang === 'ml' ? 'പാഠശാല' : 'Padashala'}
              </span>
              <span className="hidden lg:inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800 shrink-0">
                Kothanalloor HSS
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 -mt-0.5 hidden sm:block truncate">
              {currentLang === 'ml' ? 'ഡിജിറ്റൽ ക്ലാസ്സ്റൂം പ്രസന്റേഷൻ' : 'Digital Classroom Slides'}
            </p>
          </div>
        </button>

        {/* Right: Actions */}
        <div className="flex items-center flex-wrap justify-end gap-1.5 sm:gap-2.5 shrink-0">
          
          {/* Paste & Present Button */}
          <button
            type="button"
            onClick={onOpenPasteAndPresent}
            className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-95 rounded-xl shadow-sm shadow-indigo-500/20 transition-all cursor-pointer"
            title="Paste Markdown & Present Immediately"
            aria-label={currentLang === 'ml' ? 'പേസ്റ്റ് & പ്രസന്റ്' : 'Paste & Present'}
          >
            <FilePlus2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{currentLang === 'ml' ? 'പേസ്റ്റ് & പ്രസന്റ്' : 'Paste & Present'}</span>
            <span className="sm:hidden">Paste</span>
          </button>

          {/* Compact Search Button (Mobile & Small Tablets) */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 rounded-lg transition-all cursor-pointer flex items-center justify-center"
            title="Search notes"
            aria-label="Search curriculum chapters"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Quick Search Button (Desktop / Large Tablets) */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100/80 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
            aria-label="Search curriculum chapters"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded shadow-xs">
              Ctrl K
            </kbd>
          </button>

          {/* WhatsApp Contributor Link */}
          <a
            href={WHATSAPP_CONTACT_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800/80 rounded-xl transition-all"
            title="Collaborate or share notes on WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>WhatsApp</span>
          </a>

          {/* Offline Pill Indicator */}
          {isOffline && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-semibold" title="Offline Mode active">
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{currentLang === 'ml' ? 'ഓഫ്‌ലൈൻ മോഡ്' : 'Offline Mode'}</span>
            </div>
          )}

          {/* Sync / Refresh Button */}
          {onRefreshContent && (
            <button
              type="button"
              onClick={onRefreshContent}
              disabled={isRefreshing}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700 cursor-pointer disabled:opacity-50 flex items-center justify-center"
              title={currentLang === 'ml' ? 'ഉള്ളടക്കം പുതുക്കുക (Sync New Notes)' : 'Sync & Check for New Uploads'}
              aria-label="Refresh and sync notes"
            >
              <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-indigo-600' : ''}`} aria-hidden="true" />
            </button>
          )}

          {/* Medium Switcher: Compact on phones, Full pill on Tablet/PC */}
          <div className="sm:hidden">
            <LanguageSwitcher currentLang={currentLang} onToggle={onToggleLang} variant="compact" />
          </div>
          <div className="hidden sm:inline-flex">
            <LanguageSwitcher currentLang={currentLang} onToggle={onToggleLang} />
          </div>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700 cursor-pointer flex items-center justify-center"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle display theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" /> : <Moon className="w-4 h-4 text-slate-600" aria-hidden="true" />}
          </button>

          {/* GitHub Link */}
          <a
            href="https://github.com/kothanalloorhss/paadashala"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors items-center justify-center"
            title="GitHub Repository"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

        </div>

      </div>
    </header>
  );
}
