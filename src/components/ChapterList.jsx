import React from 'react';
import {
  Presentation,
  Clock,
  Layers,
  ArrowRight,
  BookOpen,
  Sparkles,
  Globe2,
  FilePlus2,
  MessageCircle
} from 'lucide-react';
import { WHATSAPP_CONTACT_URL } from './Navbar';
import { isLanguageSubject } from '../utils/subjectUtils';

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function ChapterList({
  currentClass,
  currentSubject,
  chapters,
  currentLang,
  onSelectChapter,
  onOpenPasteAndPresent,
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
              {chapters.length} {isMl ? 'അധ്യായങ്ങൾ ലഭ്യമാണ്' : 'Chapters Available'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isMl ? currentSubject.name_ml : currentSubject.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isMl ? currentSubject.name : currentSubject.name_ml} • {isMl ? 'പഠന സ്ലൈഡുകളും നോട്ടുകളും' : 'Classroom Presentation Decks & Notes'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPasteAndPresent}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>{isMl ? 'സ്വന്തം നോട്ട് പ്രസന്റ് ചെയ്യുക' : 'Paste Your Note'}</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors shrink-0 cursor-pointer"
          >
            ← {isMl ? 'മറ്റു വിഷയങ്ങൾ' : 'Back to Subjects'}
          </button>
        </div>
      </div>

      {/* Chapters List */}
      <section aria-labelledby="chapters-heading" className="space-y-4">
        <h2 id="chapters-heading" className="text-lg font-bold text-slate-900 dark:text-white">
          {isMl ? 'പാഠഭാഗങ്ങൾ (അധ്യായങ്ങൾ)' : 'Syllabus Chapters'}
        </h2>

        {chapters.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              {isMl ? 'ഈ വിഷയത്തിൽ പുതിയ അധ്യായങ്ങൾ ഉടൻ ലഭ്യമാകും.' : 'New chapters for this subject are being prepared.'}
            </p>
            <button
              type="button"
              onClick={onOpenPasteAndPresent}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-sm"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span>{isMl ? 'നിങ്ങളുടെ നോട്ട് ഇവിടെ പേസ്റ്റ് ചെയ്യാം' : 'Paste & Present Your Notes Now'}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {chapters.map((ch, idx) => {
              const topics = isMl ? (ch.topics_ml || ch.topics) : ch.topics;
              const isLangSubject = isLanguageSubject(currentSubject?.id);
              const isSingleVersion = isLangSubject || ch.single_version || Boolean(ch.files?.single);
              const hasDual = !isSingleVersion && ch.files?.ml && ch.files?.en && ch.files.ml !== ch.files.en;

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

                      {!isLangSubject && (
                        hasDual ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                            <Globe2 className="w-3 h-3" />
                            <span>മലയാളം & English</span>
                          </span>
                        ) : !isSingleVersion && ch.files?.ml ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
                            <span>മലയാളം പതിപ്പ്</span>
                          </span>
                        ) : !isSingleVersion && ch.files?.en ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                            <span>English Version</span>
                          </span>
                        ) : null
                      )}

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
                        {isMl ? (ch.title_ml || ch.title) : ch.title}
                      </h3>
                      {ch.title_ml && ch.title && ch.title_ml !== ch.title && (
                        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                          {isMl ? ch.title : ch.title_ml}
                        </p>
                      )}
                    </div>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {isMl ? (ch.description_ml || ch.description) : ch.description}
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
        )}
      </section>

      {/* WhatsApp Collaborate Callout */}
      <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="text-slate-600 dark:text-slate-300">
          {isMl
            ? 'ഈ വിഷയത്തിൽ പുതിയ പാഠഭാഗങ്ങളോ നോട്ടുകളോ ചേർക്കാൻ താല്പര്യമുണ്ടോ?'
            : 'Want to contribute more chapters or slide notes for this subject?'}
        </span>
        <a
          href={WHATSAPP_CONTACT_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>{isMl ? 'വാട്സാപ്പിൽ ബന്ധപ്പെടുക' : 'Contact on WhatsApp'}</span>
        </a>
      </div>
    </div>
  );
}
