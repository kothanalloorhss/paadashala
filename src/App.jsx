import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Breadcrumb from './components/Breadcrumb';
import ClassGrid from './components/ClassGrid';
import SubjectGrid from './components/SubjectGrid';
import ChapterList from './components/ChapterList';
import SlidePresenter from './components/SlidePresenter';
import GlobalSearchModal from './components/GlobalSearchModal';
import { defaultCatalog } from './data/embeddedCatalog';

export default function App() {
  const [catalog, setCatalog] = useState(defaultCatalog);
  const [currentLang, setCurrentLang] = useState('ml'); // Default to Malayalam, switchable anytime
  const [darkMode, setDarkMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Navigation State
  // view: 'home' | 'class' | 'subject' | 'presentation'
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

  // Synchronize state with URL parameters for direct linkability
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cls = params.get('cls');
    const sub = params.get('sub');
    const ch = params.get('ch');
    const l = params.get('lang');

    if (l) setCurrentLang(l);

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
  const updateUrl = (newView, cls, sub, ch) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('cls');
    url.searchParams.delete('sub');
    url.searchParams.delete('ch');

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

  const handleNavigateBreadcrumb = (target, payload) => {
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

  // Active object references
  const currentClass = catalog.classes.find((c) => c.id === selectedClassId);
  const subjectsForClass = selectedClassId ? catalog.subjects[selectedClassId] || [] : [];
  const currentSubject = subjectsForClass.find((s) => s.id === selectedSubjectId);
  const chaptersKey = `${selectedClassId}_${selectedSubjectId}`;
  const chaptersForSubject = catalog.chapters[chaptersKey] || [];

  // Construct breadcrumbs
  const breadcrumbs = [];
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
  if (selectedChapter) {
    breadcrumbs.push({
      label: currentLang === 'ml' ? selectedChapter.title_ml : selectedChapter.title,
      target: 'presentation'
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Navbar (hidden when in slide presentation to maximize screen real estate, or compact) */}
      {view !== 'presentation' && (
        <Navbar
          currentLang={currentLang}
          onToggleLang={toggleLang}
          onOpenSearch={() => setIsSearchOpen(true)}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onGoHome={handleGoHome}
        />
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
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
            onBack={() => {
              setView('class');
              setSelectedSubjectId(null);
            }}
          />
        )}

        {view === 'presentation' && selectedChapter && (
          <SlidePresenter
            chapter={selectedChapter}
            currentClass={currentClass}
            currentSubject={currentSubject}
            initialLang={currentLang}
            onBack={() => {
              if (selectedSubjectId) {
                setView('subject');
              } else {
                handleGoHome();
              }
              updateUrl('subject', selectedClassId, selectedSubjectId, null);
            }}
          />
        )}
      </main>

      {/* Footer */}
      {view !== 'presentation' && (
        <footer className="mt-auto border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 py-6 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div>
              <p className="font-semibold text-slate-700 dark:text-slate-200">
                Padashala • Kothanalloor HSS Digital Classroom Portal
              </p>
              <p className="mt-0.5">
                Modern slide presentation system designed for smartboards, projectors, and mobile learning.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span>Classes 5 – 10</span>
              <span>•</span>
              <span>Bilingual (മലയാളം / English)</span>
              <span>•</span>
              <a
                href="https://github.com/kothanalloorhss/paadashala"
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium underline"
              >
                GitHub Repository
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
