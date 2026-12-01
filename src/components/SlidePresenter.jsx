import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Languages,
  Layers,
  Lightbulb,
  ArrowLeft,
  ZoomIn,
  MessageCircle,
  Sparkles,
  Palette
} from 'lucide-react';
import { parseMarkdownToSlides } from '../utils/markdownParser';
import { isLanguageSubject } from '../utils/subjectUtils';
import SlideOverviewModal from './SlideOverviewModal';

const PRESENTATION_THEMES = {
  whiteboard: {
    id: 'whiteboard',
    label: 'Whiteboard',
    bg: 'bg-white text-slate-800',
    cardBg: 'bg-slate-50 border-slate-200',
    headerColor: 'text-indigo-900',
    accentColor: 'text-indigo-600',
    barBg: 'bg-slate-100/90 border-slate-200',
    slideShadow: 'shadow-lg border-slate-200'
  },
  smartboard: {
    id: 'smartboard',
    label: 'Smartboard (Dark)',
    bg: 'bg-slate-950 text-slate-100',
    cardBg: 'bg-slate-900 border-slate-800',
    headerColor: 'text-indigo-300',
    accentColor: 'text-indigo-400',
    barBg: 'bg-slate-900/90 border-slate-800',
    slideShadow: 'shadow-2xl border-slate-800'
  },
  chalkboard: {
    id: 'chalkboard',
    label: 'Chalkboard (Green)',
    bg: 'bg-[#153424] text-[#f4f7f4]',
    cardBg: 'bg-[#1b432e] border-[#295e42]',
    headerColor: 'text-[#e2f1e6]',
    accentColor: 'text-[#9ee3b7]',
    barBg: 'bg-[#112a1d]/90 border-[#24523a]',
    slideShadow: 'shadow-2xl border-[#24523a]'
  }
};

// WhatsApp collaborator contact link
const WHATSAPP_CONTRIBUTOR_URL = "https://wa.me/YOUR_NUMBER?text=Hi%20Padashala%20Team,%20I%20am%20a%20teacher/contributor%20and%20would%20like%20to%20share%20notes%20or%20collaborate%20on%20classroom%20slides!";

export default function SlidePresenter({
  chapter,
  currentClass,
  currentSubject,
  initialLang = 'ml',
  onBack
}) {
  const [lang, setLang] = useState(initialLang);
  const [slides, setSlides] = useState([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [showTeacherTip, setShowTeacherTip] = useState(() => {
    return localStorage.getItem('padashala_show_teachertip') === 'true';
  });
  const [themeKey, setThemeKey] = useState(() => {
    return localStorage.getItem('padashala_board_theme') || 'whiteboard';
  });
  const [fontSizeLevel, setFontSizeLevel] = useState(() => {
    const saved = localStorage.getItem('padashala_font_size');
    return saved !== null ? parseInt(saved, 10) : 1; // 0: standard, 1: large, 2: extra-large
  });

  const handleSetThemeKey = (newTheme) => {
    setThemeKey(newTheme);
    localStorage.setItem('padashala_board_theme', newTheme);
  };

  const handleToggleFontSize = () => {
    setFontSizeLevel((prev) => {
      const next = (prev + 1) % 3;
      localStorage.setItem('padashala_font_size', next.toString());
      return next;
    });
  };

  const handleToggleTeacherTip = () => {
    setShowTeacherTip((prev) => {
      const next = !prev;
      localStorage.setItem('padashala_show_teachertip', next.toString());
      return next;
    });
  };

  const presenterRef = useRef(null);
  const touchStartRef = useRef(null);
  const slideScrollRef = useRef(null);

  const cycleTheme = () => {
    const keys = Object.keys(PRESENTATION_THEMES);
    const nextIdx = (keys.indexOf(themeKey) + 1) % keys.length;
    handleSetThemeKey(keys[nextIdx]);
  };

  // Scroll slide content back to top when changing slides
  useEffect(() => {
    if (slideScrollRef.current) {
      slideScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentSlideIndex]);

  // Language subjects only ever have one note version (no English/Malayalam dual versions)
  const isLangSubject = isLanguageSubject(currentSubject?.id) || Boolean(chapter?.single_version);

  // Check if distinct dual-language files exist for this chapter
  const hasDualFiles =
    !isLangSubject &&
    Boolean(chapter?.files?.ml && chapter?.files?.en && chapter.files.ml !== chapter.files.en);

  // Determine current file path or direct rawMarkdown
  const currentFilePath = chapter?.files
    ? isLangSubject
      ? chapter.files.single || Object.values(chapter.files)[0] || null
      : chapter.files[lang] ||
        chapter.files.single ||
        chapter.files.en ||
        chapter.files.ml ||
        Object.values(chapter.files)[0] ||
        null
    : null;

  // Load markdown content when file or lang changes
  useEffect(() => {
    let isCancelled = false;

    async function loadMarkdown() {
      // 1. If direct rawMarkdown was provided (Paste & Present or Personal Notes)
      if (chapter?.rawMarkdown) {
        setLoading(true);
        setError(null);
        const parsed = parseMarkdownToSlides(chapter.rawMarkdown);
        if (!isCancelled) {
          setSlides(parsed);
          setCurrentSlideIndex(0);
          setLoading(false);
        }
        return;
      }

      // 2. Load from remote file path
      if (!currentFilePath) {
        setError('No slide markdown file specified for this chapter.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Cache-busting query to always fetch the latest version of uploaded/edited notes
        const fetchUrl = `${currentFilePath}${currentFilePath.includes('?') ? '&' : '?'}v=${Date.now()}`;
        const response = await fetch(fetchUrl, {
          cache: 'no-cache',
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache'
          }
        });
        if (!response.ok) {
          throw new Error(`Failed to load slide deck (HTTP ${response.status})`);
        }
        const text = await response.text();
        if (!isCancelled) {
          const parsed = parseMarkdownToSlides(text);
          setSlides(parsed);
          // Keep within bounds
          setCurrentSlideIndex((prev) => Math.min(prev, Math.max(0, parsed.length - 1)));
          setLoading(false);
        }
      } catch (err) {
        console.error('Error fetching markdown:', err);
        if (!isCancelled) {
          setError(err.message || 'Error loading slides');
          setLoading(false);
        }
      }
    }

    loadMarkdown();

    return () => {
      isCancelled = true;
    };
  }, [currentFilePath, lang, chapter?.rawMarkdown]);

  // Fullscreen toggle with CSS fallback for devices without native Fullscreen API (e.g. iPhone Safari)
  const toggleFullscreen = () => {
    if (!document.fullscreenElement && !isFullscreen) {
      if (presenterRef.current?.requestFullscreen) {
        presenterRef.current.requestFullscreen().catch(() => {
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {
        setIsFullscreen(false);
      });
    } else {
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(!!document.fullscreenElement);
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Navigation handlers
  const goToNextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const goToPrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  // Touchscreen Swipe Navigation (left = next, right = prev)
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    // Do not intercept horizontal swipes inside horizontally scrollable tables or code blocks
    if (e.target.closest('.slide-table-wrapper, pre')) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now()
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const elapsed = Date.now() - touchStartRef.current.time;
    touchStartRef.current = null;

    // Require clear horizontal swipe (> 48px, mostly horizontal, under 600ms)
    if (elapsed < 600 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        goToNextSlide();
      } else {
        goToPrevSlide();
      }
    }
  };

  // Keyboard Navigation
  useEffect(() => {
    function handleKeyDown(e) {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          goToNextSlide();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goToPrevSlide();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'o':
        case 'O':
          e.preventDefault();
          setShowOverview((prev) => !prev);
          break;
        case 't':
        case 'T':
          e.preventDefault();
          handleToggleTeacherTip();
          break;
        case 'm':
        case 'M':
        case 'l':
        case 'L':
          if (hasDualFiles) {
            e.preventDefault();
            setLang((prev) => (prev === 'ml' ? 'en' : 'ml'));
          }
          break;
        case 'Escape':
          if (showOverview) {
            setShowOverview(false);
          } else if (isFullscreen && !document.fullscreenElement) {
            setIsFullscreen(false);
          }
          break;
        default:
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length, currentSlideIndex, showOverview, hasDualFiles]);

  const currentTheme = PRESENTATION_THEMES[themeKey] || PRESENTATION_THEMES.whiteboard;
  const currentSlide = slides[currentSlideIndex];
  const progressPercent = slides.length > 0 ? ((currentSlideIndex + 1) / slides.length) * 100 : 0;

  // Font size classes with generous scaling and balanced line-heights
  const fontSizes = [
    'text-base sm:text-lg',
    'text-lg sm:text-xl lg:text-2xl',
    'text-xl sm:text-2xl lg:text-3xl'
  ];

  return (
    <div
      ref={presenterRef}
      className={`flex flex-col justify-between transition-colors duration-300 relative ${currentTheme.bg} ${
        isFullscreen
          ? 'fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden p-2 sm:p-6 safe-top safe-bottom safe-inline'
          : 'min-h-[calc(100dvh-1rem)] sm:min-h-[calc(100dvh-2rem)] rounded-2xl sm:rounded-3xl border shadow-xl p-2 sm:p-6 my-1 sm:my-3'
      } theme-${themeKey}`}
    >
      {/* Top Bar / Presentation Controls */}
      <header className={`select-none flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 rounded-2xl backdrop-blur-md border ${currentTheme.barBg} shadow-sm z-20 shrink-0`}>
        {/* Left: Back & Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0"
            title="Exit Presentation"
            aria-label="Exit presentation and go back"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="border-l border-slate-300 dark:border-slate-700 pl-2 sm:pl-3 min-w-0">
            <h2 className="text-xs sm:text-sm font-bold truncate max-w-[140px] xs:max-w-[200px] sm:max-w-md">
              {lang === 'ml' && chapter.title_ml ? chapter.title_ml : chapter.title}
            </h2>
            <p className="text-[10px] opacity-70 truncate max-w-[140px] xs:max-w-[200px] sm:max-w-md">
              {currentClass?.title ? `${currentClass.title} • ` : ''}
              {currentSubject?.name ? `${lang === 'ml' && currentSubject.name_ml ? currentSubject.name_ml : currentSubject.name}` : 'Classroom Presentation'}
            </p>
          </div>
        </div>

        {/* Center: Slide Counter & Overview */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-lg hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all border border-transparent hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer"
            title="Open Slide Overview (O)"
            aria-label={`Slide ${currentSlideIndex + 1} of ${slides.length}. Open slide overview`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
            <span>
              {slides.length > 0 ? `${currentSlideIndex + 1} / ${slides.length}` : '...'}
            </span>
          </button>
        </div>

        {/* Right: Language Switcher, Teacher Tip, Theme, Zoom & Fullscreen */}
        <div className="flex items-center flex-wrap gap-1 sm:gap-2">
          
          {/* Dual-Medium Toggle (shown if dual versions exist) */}
          {hasDualFiles && (
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ml' ? 'en' : 'ml'))}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 active:scale-95 text-xs font-bold transition-all cursor-pointer"
              title="Switch Medium (Malayalam / English) - Key: M"
              aria-label={`Switch slide medium, currently ${lang === 'ml' ? 'Malayalam' : 'English'}`}
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ml' ? 'മലയാളം' : 'English'}</span>
            </button>
          )}

          {/* Teacher Tip Toggle */}
          <button
            type="button"
            onClick={handleToggleTeacherTip}
            className={`p-2 rounded-xl active:scale-95 transition-all cursor-pointer flex items-center justify-center ${
              showTeacherTip
                ? 'bg-amber-400 text-slate-900 shadow-md ring-2 ring-amber-300'
                : 'hover:bg-black/5 dark:hover:bg-white/10 opacity-80'
            }`}
            title="Toggle Teacher Notes & Pedagogical Tips (T)"
            aria-label="Toggle teacher notes and pedagogical tips"
            aria-pressed={showTeacherTip}
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Compact Theme Switcher for Mobile & Tablets */}
          <button
            type="button"
            onClick={cycleTheme}
            className="lg:hidden p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 opacity-80 cursor-pointer flex items-center justify-center"
            title={`Board Theme: ${currentTheme.label} (Tap to switch)`}
            aria-label={`Switch board theme, currently ${currentTheme.label}`}
          >
            <Palette className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Theme Dropdown / Switcher for Desktop/Projector */}
          <div className="hidden lg:flex items-center bg-black/5 dark:bg-white/5 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700" role="group" aria-label="Board theme">
            {Object.values(PRESENTATION_THEMES).map((thm) => (
              <button
                key={thm.id}
                type="button"
                onClick={() => handleSetThemeKey(thm.id)}
                aria-pressed={themeKey === thm.id}
                className={`px-2 py-1 text-[10px] font-semibold rounded cursor-pointer ${
                  themeKey === thm.id
                    ? 'bg-white dark:bg-slate-800 shadow-xs'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                {thm.label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Font Size controls */}
          <button
            type="button"
            onClick={handleToggleFontSize}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 opacity-80 cursor-pointer flex items-center justify-center"
            title="Adjust Slide Font Size"
            aria-label="Adjust slide font size"
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
            title={isFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" aria-hidden="true" /> : <Maximize2 className="w-4 h-4" aria-hidden="true" />}
          </button>

        </div>
      </header>

      {/* Main Slide Presentation Area with swipe gestures, centered card, and Malayalam font support */}
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex-1 flex flex-col justify-center items-center py-2 sm:py-4 px-1 sm:px-6 w-full max-w-5xl mx-auto overflow-hidden slide-touch-area"
      >
        {loading ? (
          <div className="text-center space-y-3 py-16">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-semibold opacity-70">Loading classroom slide deck...</p>
          </div>
        ) : error ? (
          <div className="p-6 sm:p-8 text-center bg-rose-500/10 border border-rose-500/30 rounded-2xl max-w-md">
            <p className="text-rose-500 font-bold mb-2">Failed to load presentation</p>
            <p className="text-xs opacity-80">{error}</p>
            <button
              type="button"
              onClick={onBack}
              className="mt-4 px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-semibold"
            >
              Back to Chapters
            </button>
          </div>
        ) : currentSlide ? (
          /* Slide Card with internal smooth scrolling and responsive padding across all screens */
          <div
            ref={slideScrollRef}
            className={`w-full max-h-[calc(100dvh-11rem)] sm:max-h-[calc(100dvh-11.5rem)] overflow-y-auto overscroll-contain px-4 sm:px-10 lg:px-16 py-5 sm:py-10 rounded-2xl sm:rounded-3xl transition-all duration-300 animate-fadeIn slide-content-wrapper select-text ${fontSizes[fontSizeLevel]}`}
          >
            
            {/* Markdown rendered slide with classroom presentation typography & accessible scrollable tables */}
            <article className="slide-prose">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  table: ({ node, ...props }) => (
                    <div
                      className="slide-table-wrapper"
                      tabIndex={0}
                      role="region"
                      aria-label="Slide data table"
                    >
                      <table {...props} />
                    </div>
                  )
                }}
              >
                {currentSlide.rawContent}
              </ReactMarkdown>
            </article>

            {/* Teacher Tips Drawer */}
            {showTeacherTip && (
              <aside className="mt-6 sm:mt-8 p-4 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-sm sm:text-base animate-fadeIn flex items-start gap-3 sm:gap-3.5">
                <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="font-bold mb-1.5">
                    {lang === 'ml' ? 'അധ്യാപക നിർദ്ദേശം / ക്ലാസ്സ് പ്രവർത്തനം:' : 'Teacher Tip / Pedagogical Guidance:'}
                  </h4>
                  {currentSlide.notes && currentSlide.notes.length > 0 ? (
                    <ul className="list-disc list-inside space-y-1.5">
                      {currentSlide.notes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>
                      {lang === 'ml'
                        ? 'ഈ സ്ലൈഡിലെ പ്രധാന ആശയം വിശദീകരിച്ച ശേഷം കുട്ടികളോട് സ്വന്തം വാക്കുകളിൽ കുറിപ്പ് തയ്യാറാക്കാൻ നിർദ്ദേശിക്കുക.'
                        : 'Explain the main formula/diagram on this slide, then ask students to formulate one real-life example in their notebook.'}
                    </p>
                  )}
                </div>
              </aside>
            )}

          </div>
        ) : null}
      </main>

      {/* Bottom Bar: Navigation & Progress */}
      <footer className="select-none space-y-2 z-20 shrink-0">
        {/* Progress Bar */}
        <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 dark:bg-indigo-400 h-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Navigation Buttons */}
        <div className={`flex items-center justify-between gap-2 px-3 sm:px-4 py-2 rounded-2xl backdrop-blur-md border ${currentTheme.barBg} shadow-sm`}>
          
          {/* Previous Button */}
          <button
            type="button"
            onClick={goToPrevSlide}
            disabled={currentSlideIndex === 0}
            className="flex items-center justify-center gap-1 sm:gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            <span>Previous</span>
          </button>

          {/* Touch swipe hint on small screens */}
          <div className="flex sm:hidden items-center gap-2 text-[11px] opacity-70 font-medium">
            <span>{lang === 'ml' ? 'സ്വൈപ്പ് ചെയ്യുക' : 'Swipe'} ← →</span>
          </div>

          {/* Keyboard hints & WhatsApp share on tablet/desktop */}
          <div className="hidden sm:flex items-center gap-3 text-[11px] opacity-70">
            <span className="hidden md:inline">Use <kbd className="px-1.5 py-0.5 rounded border border-current text-[10px]">←</kbd> <kbd className="px-1.5 py-0.5 rounded border border-current text-[10px]">→</kbd> or <kbd className="px-1.5 py-0.5 rounded border border-current text-[10px]">Space</kbd></span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline"><kbd className="px-1.5 py-0.5 rounded border border-current text-[10px]">F</kbd> Fullscreen</span>
            {hasDualFiles && (
              <>
                <span className="hidden md:inline">•</span>
                <span><kbd className="px-1.5 py-0.5 rounded border border-current text-[10px]">M</kbd> Medium</span>
              </>
            )}
            <span className="hidden md:inline">•</span>
            <a
              href={WHATSAPP_CONTRIBUTOR_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline py-1"
              title="Share notes or feedback via WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share Notes</span>
            </a>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={goToNextSlide}
            disabled={currentSlideIndex >= slides.length - 1}
            className="flex items-center justify-center gap-1 sm:gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-md shadow-indigo-600/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:bg-slate-400 cursor-pointer"
            aria-label="Next slide"
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

        </div>
      </footer>

      {/* Slide Overview Modal */}
      <SlideOverviewModal
        isOpen={showOverview}
        onClose={() => setShowOverview(false)}
        slides={slides}
        currentSlideIndex={currentSlideIndex}
        onSelectSlide={(idx) => setCurrentSlideIndex(idx)}
        currentLang={lang}
      />
    </div>
  );
}
