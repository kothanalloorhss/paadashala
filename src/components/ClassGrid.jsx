import React from 'react';
import { GraduationCap, ArrowRight, BookOpen, Layers, Sparkles } from 'lucide-react';

export default function ClassGrid({ classes, subjectsByClass, currentLang, onSelectClass }) {
  const isMl = currentLang === 'ml';

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-10 shadow-xl border border-indigo-700/30">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{isMl ? 'കോതനല്ലൂർ എച്ച്.എസ്.എസ് പാഠശാല' : 'Kothanalloor HSS • Digital Learning Hub'}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {isMl ? 'ക്ലാസ്സ്റൂം നോട്ട്സും സ്ലൈഡ് പ്രസന്റേഷനും' : 'Interactive Classroom Notes & Slides'}
          </h1>

          <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed">
            {isMl
              ? 'ക്ലാസ്സുകൾ തിരഞ്ഞെടുത്ത് അധ്യായങ്ങൾ തുറക്കൂ. മലയാളത്തിലും ഇംഗ്ലീഷിലും പ്രസന്റേഷൻ മോഡിൽ എളുപ്പത്തിൽ പഠിക്കാം, പഠിപ്പിക്കാം.'
              : 'Select a class below to explore subjects, view chapter notes in Markdown, and launch interactive slide presentations anytime with bilingual support.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-indigo-200/80">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg">
              <Layers className="w-3.5 h-3.5" /> Classes 5 – 10
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg">
              <BookOpen className="w-3.5 h-3.5" /> Markdown Decks
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg">
              <GraduationCap className="w-3.5 h-3.5" /> Malayalam & English
            </span>
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section aria-labelledby="classes-heading">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 id="classes-heading" className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isMl ? 'ക്ലാസ്സുകൾ തിരഞ്ഞെടുക്കുക' : 'Select a Class'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {isMl ? 'പാഠഭാഗങ്ങളും സ്ലൈഡുകളും കാണാൻ ക്ലാസ്സിൽ ക്ലിക്ക് ചെയ്യുക' : 'Choose a class to browse subjects and chapters'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {classes.map((cls) => {
            const subjects = subjectsByClass[cls.id] || [];
            const totalChapters = subjects.reduce((sum, s) => sum + (s.chapters_count || 0), 0);

            return (
              <article
                key={cls.id}
                onClick={() => onSelectClass(cls.id)}
                className="group relative bg-white dark:bg-slate-800/90 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white font-extrabold text-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                      {cls.number}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600">
                      {cls.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {isMl ? cls.title_ml : cls.title}
                  </h3>

                  <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                    {isMl ? cls.title : cls.title_ml}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 line-clamp-2 leading-relaxed">
                    {isMl ? cls.description_ml : cls.description}
                  </p>
                </div>

                {/* Footer Stats & Button */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>{subjects.length} {isMl ? 'വിഷയങ്ങൾ' : 'Subjects'}</span>
                    <span>•</span>
                    <span>{totalChapters} {isMl ? 'അധ്യായങ്ങൾ' : 'Chapters'}</span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>{isMl ? 'തുടങ്ങുക' : 'Explore'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
