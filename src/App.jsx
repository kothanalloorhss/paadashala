import React, { useState, useEffect } from 'react';
import Navbar, { WHATSAPP_CONTACT_URL } from './components/Navbar';
import Breadcrumb from './components/Breadcrumb';
import ClassGrid from './components/ClassGrid';
import SubjectGrid from './components/SubjectGrid';
import ChapterList from './components/ChapterList';
import SlidePresenter from './components/SlidePresenter';
import PasteAndPresent from './components/PasteAndPresent';
import GlobalSearchModal from './components/GlobalSearchModal';
import { defaultCatalog } from './data/embeddedCatalog';

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function App() {
  const [catalog, setCatalog] = useState(defaultCatalog);
  const [currentLang, setCurrentLang] = useState('ml');
  const [darkMode, setDarkMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Monitor Online/Offline Status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Dynamic Catalog Fetcher & Live Synchronizer
  const fetchLatestCatalog = async (silent = true) => {
    if (!navigator.onLine) {
      // If offline, check localStorage backup or rely on service worker cache
      const cached = localStorage.getItem('padashala_cached_catalog');
      if (cached) {
        try {
          setCatalog(JSON.parse(cached));
        } catch (e) {}
      }
      return;
    }

    if (!silent) setIsRefreshing(true);
    try {
      const basePath = import.meta.env.BASE_URL || '/';
      const cleanBase = basePath.endsWith('/') ? basePath : basePath + '/';
      const catalogUrl = `${cleanBase}content/catalog.json?v=${Date.now()}`;
      
      const res = await fetch(catalogUrl, {
        cache: 'no-cache',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        }
      });

      if (res.ok) {
        const freshCatalog = await res.json();
        setCatalog(freshCatalog);
        setLastUpdatedTime(new Date());
        try {
          localStorage.setItem('padashala_cached_catalog', JSON.stringify(freshCatalog));
        } catch (e) {}
      }
    } catch (err) {
      console.warn('Could not fetch remote catalog, using bundled/cached catalog:', err);
      const cached = localStorage.getItem('padashala_cached_catalog');
      if (cached) {
        try {
          setCatalog(JSON.parse(cached));
        } catch (e) {}
      }
    } finally {
      if (!silent) setIsRefreshing(false);
    }
  };

  // Pre-cache all catalog notes in the background once catalog is loaded (so all slides work offline)
  useEffect(() => {
    if (!catalog?.chapters || !navigator.onLine) return;

    const urlsToCache = [];
    Object.values(catalog.chapters).forEach((chapList) => {
      if (Array.isArray(chapList)) {
        chapList.forEach((ch) => {
          if (ch?.files) {
            Object.values(ch.files).forEach((filePath) => {
              if (filePath && typeof filePath === 'string') {
                urlsToCache.push(filePath);
              }
            });
          }
        });
      }
    });

    if (urlsToCache.length > 0 && 'caches' in window) {
      // Warm up cache for offline classroom presentations
      caches.open('padashala-v2').then((cache) => {
        urlsToCache.forEach((url) => {
          fetch(url)
            .then((res) => {
              if (res.ok) cache.put(url, res);
            })
            .catch(() => {});
        });
      });
    }
  }, [catalog]);

  // 1. Fetch latest catalog immediately on load & poll periodically for new uploads/changes
  useEffect(() => {
    fetchLatestCatalog(true);

    // Check for new uploads every 20 seconds, and when tab regains focus
    const interval = setInterval(() => {
      fetchLatestCatalog(true);
    }, 20000);

    const handleFocus = () => {
      fetchLatestCatalog(true);
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // Navigation State
  // view: 'home' | 'class' | 'subject' | 'presentation' | 'paste'
  const [view, setView] = useState('home');
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);

  // Initialize theme from system or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('padashala_theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const savedLang = localStorage.getItem('padashala_lang');
    if (savedLang) {
      setCurrentLang(savedLang);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('padashala_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('padashala_theme', 'light');
      }
      return next;
    });
  };

  const toggleLang = (lang) => {
    const nextLang = lang || (currentLang === 'ml' ? 'en' : 'ml');
    setCurrentLang(nextLang);
    localStorage.setItem('padashala_lang', nextLang);
  };

  // Synchronize state with URL parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    const cls = params.get('cls');
    const sub = params.get('sub');
    const ch = params.get('ch');
    const l = params.get('lang');

    if (l) setCurrentLang(l);

    if (mode === 'paste') {
      setView('paste');
      return;
    }

    if (cls && catalog.classes.some((c) => c.id === cls)) {
      setSelectedClassId(cls);
      if (sub && catalog.subjects[cls]?.some((s) => s.id === sub)) {
        setSelectedSubjectId(sub);
        if (ch) {
          const key = `${cls}_${sub}`;
          const foundCh = catalog.chapters[key]?.find((c) => c.id === ch);
          if (foundCh) {
            setSelectedChapter(foundCh);
            setView('presentation');
            return;
          }
        }
        setView('subject');
        return;
      }
      setView('class');
      return;
    }
  }, [catalog]);

  // Update URL helper
  const updateUrl = (newView, cls, sub, ch, extraMode) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('cls');
    url.searchParams.delete('sub');
    url.searchParams.delete('ch');
    url.searchParams.delete('mode');

    if (extraMode) url.searchParams.set('mode', extraMode);
    if (cls) url.searchParams.set('cls', cls);
    if (sub) url.searchParams.set('sub', sub);
    if (ch) url.searchParams.set('ch', ch.id || ch);

    window.history.pushState({}, '', url.toString());
  };

  // Navigation Handlers
  const handleSelectClass = (clsId) => {
    setSelectedClassId(clsId);
    setSelectedSubjectId(null);
    setSelectedChapter(null);
    setView('class');
    updateUrl('class', clsId, null, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subId) => {
    setSelectedSubjectId(subId);
    setSelectedChapter(null);
    setView('subject');
    updateUrl('subject', selectedClassId, subId, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (ch) => {
    setSelectedChapter(ch);
    setView('presentation');
    updateUrl('presentation', selectedClassId, selectedSubjectId, ch);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setSelectedClassId(null);
    setSelectedSubjectId(null);
    setSelectedChapter(null);
    setView('home');
    updateUrl('home', null, null, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPasteAndPresent = () => {
    setView('paste');
    updateUrl('paste', null, null, null, 'paste');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomPresent = (customChapter) => {
    setSelectedChapter(customChapter);
    setView('presentation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateBreadcrumb = (target) => {
    if (target === 'home') {
      handleGoHome();
    } else if (target === 'class') {
      setSelectedSubjectId(null);
      setSelectedChapter(null);
      setView('class');
      updateUrl('class', selectedClassId, null, null);
    } else if (target === 'subject') {
      setSelectedChapter(null);
      setView('subject');
      updateUrl('subject', selectedClassId, selectedSubjectId, null);
    }
  };

  // Active references
  const currentClass = catalog.classes.find((c) => c.id === selectedClassId);
  const subjectsForClass = selectedClassId ? catalog.subjects[selectedClassId] || [] : [];
  const currentSubject = subjectsForClass.find((s) => s.id === selectedSubjectId);
  const chaptersKey = `${selectedClassId}_${selectedSubjectId}`;
  const chaptersForSubject = catalog.chapters[chaptersKey] || [];

  // Construct breadcrumbs
  const breadcrumbs = [];
  if (view === 'paste') {
    breadcrumbs.push({
      label: currentLang === 'ml' ? 'പേസ്റ്റ് & പ്രസന്റ്' : 'Paste & Present',
      target: 'paste'
    });
  } else {
    if (currentClass) {
      breadcrumbs.push({
        label: currentLang === 'ml' ? currentClass.title_ml : currentClass.title,
        target: 'class'
      });
    }
    if (currentSubject) {
      breadcrumbs.push({
        label: currentLang === 'ml' ? currentSubject.name_ml : currentSubject.name,
        target: 'subject'
      });
    }
    if (selectedChapter && !selectedChapter.rawMarkdown) {
      breadcrumbs.push({
        label: currentLang === 'ml' && selectedChapter.title_ml ? selectedChapter.title_ml : selectedChapter.title,
        target: 'presentation'
      });
    }
  }

  return (
    <div className="min-h-[100dvh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Navbar */}
      {view !== 'presentation' && (
        <Navbar
          currentLang={currentLang}
          onToggleLang={toggleLang}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenPasteAndPresent={handleOpenPasteAndPresent}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onGoHome={handleGoHome}
          onRefreshContent={() => fetchLatestCatalog(false)}
          isRefreshing={isRefreshing}
          isOffline={isOffline}
        />
      )}

      {/* Main Container */}
      <main className={`flex-1 max-w-7xl w-full mx-auto ${
        view === 'presentation' ? 'px-1.5 py-1 sm:px-6 sm:py-3' : 'px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6'
      }`}>
        
        {/* Breadcrumb Navigation */}
        {view !== 'home' && view !== 'presentation' && (
          <Breadcrumb items={breadcrumbs} onNavigate={handleNavigateBreadcrumb} />
        )}

        {/* View Switching */}
        {view === 'home' && (
          <ClassGrid
            classes={catalog.classes}
            subjectsByClass={catalog.subjects}
            currentLang={currentLang}
            onSelectClass={handleSelectClass}
            onOpenPasteAndPresent={handleOpenPasteAndPresent}
          />
        )}

        {view === 'class' && currentClass && (
          <SubjectGrid
            currentClass={currentClass}
            subjects={subjectsForClass}
            currentLang={currentLang}
            onSelectSubject={handleSelectSubject}
            onBack={handleGoHome}
          />
        )}

        {view === 'subject' && currentClass && currentSubject && (
          <ChapterList
            currentClass={currentClass}
            currentSubject={currentSubject}
            chapters={chaptersForSubject}
            currentLang={currentLang}
            onSelectChapter={handleSelectChapter}
            onOpenPasteAndPresent={handleOpenPasteAndPresent}
            onBack={() => {
              setView('class');
              setSelectedSubjectId(null);
            }}
          />
        )}

        {view === 'paste' && (
          <PasteAndPresent
            onPresent={handleCustomPresent}
            onBack={handleGoHome}
            currentLang={currentLang}
          />
        )}

        {view === 'presentation' && selectedChapter && (
          <SlidePresenter
            chapter={selectedChapter}
            currentClass={currentClass}
            currentSubject={currentSubject}
            initialLang={currentLang}
            onBack={() => {
              if (selectedChapter.rawMarkdown) {
                setView('paste');
              } else if (selectedSubjectId) {
                setView('subject');
              } else {
                handleGoHome();
              }
            }}
          />
        )}
      </main>

      {/* Footer */}
      {view !== 'presentation' && (
        <footer className="mt-auto border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 py-6 safe-bottom transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div>
              <p className="font-semibold text-slate-700 dark:text-slate-200">
                Padashala • Kothanalloor HSS Digital Classroom Portal
              </p>
              <p className="mt-0.5">
                Modern slide presentation system designed for smartboards, projectors, and mobile learning.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleOpenPasteAndPresent}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium underline cursor-pointer"
              >
                Paste & Present
              </button>
              <span>•</span>
              <a
                href={WHATSAPP_CONTACT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Collaboration</span>
              </a>
              <span>•</span>
              <a
                href="https://github.com/kothanalloorhss/paadashala"
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium underline"
              >
                GitHub Repo
              </a>
            </div>
          </div>
        </footer>
      )}

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        catalog={catalog}
        onSelectResult={(clsId, subId, chapter) => {
          setSelectedClassId(clsId);
          setSelectedSubjectId(subId);
          setSelectedChapter(chapter);
          setView('presentation');
          updateUrl('presentation', clsId, subId, chapter);
        }}
        currentLang={currentLang}
      />
    </div>
  );
}
