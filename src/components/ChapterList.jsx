import React from 'react';
import {
  Presentation,
  Clock,
  Layers,
  ArrowRight,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Globe2
} from 'lucide-react';

export default function ChapterList({
  currentClass,
  currentSubject,
  chapters,
  currentLang,
  onSelectChapter,
  onBack
}) {
  const isMl = currentLang === 'ml';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Subject Header Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
              {isMl ? currentClass.title_ml : currentClass.title}
            </span>
            <span className="text-xs text-slate-400">
              {chapters.length} {isMl ? 'അധ്യായങ്ങൾ' : 'Chapters in syllabus'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isMl ? currentSubject.name_ml : currentSubject.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isMl ? currentSubject.name : currentSubject.name_ml} • {isMl ? 'പഠന സ്ലൈഡുകളും നോട്ടുകളും' : 'Classroom Presentation Decks & Notes'}
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors shrink-0"
        >
          ← {isMl ? 'മറ്റു വിഷയങ്ങൾ' : 'Back to Subjects'}
        </button>
      </div>

      {/* Chapters List */}
      <section aria-labelledby="chapters-heading" className="space-y-4">
        <h2 id="chapters-heading" className="text-lg font-bold text-slate-900 dark:text-white">
          {isMl ? 'പാഠഭാഗങ്ങൾ (അധ്യായങ്ങൾ)' : 'Syllabus Chapters'}
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {chapters.map((ch, idx) => {
            const topics = isMl ? (ch.topics_ml || ch.topics) : ch.topics;

            return (
              <article
                key={ch.id}
                className="group bg-white dark:bg-slate-800/90 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-3 flex-1">
                  {/* Chapter number & Language Availability */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                      {isMl ? `അധ്യായം ${ch.number || idx + 1}` : `Chapter ${ch.number || idx + 1}`}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                      <Globe2 className="w-3 h-3" />
                      <span>മലയാളം & English</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{ch.slides_count || 8} {isMl ? 'സ്ലൈഡുകൾ' : 'Slides'}</span>
                    </span>

                    {ch.duration && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{ch.duration}</span>
                      </span>
                    )}
                  </div>

                  {/* Titles */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {isMl ? ch.title_ml : ch.title}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                      {isMl ? ch.title : ch.title_ml}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {isMl ? ch.description_ml : ch.description}
                  </p>

                  {/* Key Topics Tags */}
                  {topics && topics.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {topics.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-600/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Action */}
                <div className="flex sm:flex-col items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectChapter(ch)}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 hover:gap-3 transition-all cursor-pointer"
                  >
                    <Presentation className="w-4 h-4" />
                    <span>{isMl ? 'പ്രസന്റേഷൻ തുടങ്ങുക' : 'Start Presentation'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
