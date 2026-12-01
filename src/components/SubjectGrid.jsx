import React from 'react';
import {
  Zap,
  FlaskConical,
  Dna,
  Calculator,
  Globe,
  Microscope,
  Leaf,
  Sparkles,
  Sprout,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Laptop,
  Languages,
  Compass,
  FileText
} from 'lucide-react';

const ICON_MAP = {
  Zap,
  FlaskConical,
  Dna,
  Calculator,
  Globe,
  Microscope,
  Leaf,
  Sparkles,
  Sprout,
  BookOpen,
  Laptop,
  Languages,
  Compass,
  FileText
};

export default function SubjectGrid({
  currentClass,
  subjects,
  currentLang,
  onSelectSubject,
  onBack
}) {
  const isMl = currentLang === 'ml';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Class Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold">
              {currentClass.badge}
            </span>
            <span className="text-xs text-slate-400">
              {subjects.length} {isMl ? 'വിഷയങ്ങൾ ലഭ്യമാണ്' : 'Subjects Available'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isMl ? currentClass.title_ml : currentClass.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            {isMl ? currentClass.description_ml : currentClass.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 text-xs font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 shrink-0"
        >
          ← {isMl ? 'എല്ലാ ക്ലാസ്സുകളും' : 'All Classes'}
        </button>
      </div>

      {/* Subjects Grid */}
      <section aria-labelledby="subjects-heading">
        <h2 id="subjects-heading" className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          {isMl ? 'വിഷയം തിരഞ്ഞെടുക്കുക' : 'Choose a Subject'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((sub) => {
            const IconComponent = ICON_MAP[sub.icon] || BookOpen;

            return (
              <article
                key={sub.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectSubject(sub.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSubject(sub.id);
                  }
                }}
                aria-label={`${isMl ? sub.name_ml : sub.name} - ${sub.chapters_count || 1} chapters`}
                className="group relative bg-white dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shadow-sm hover:shadow-xl hover:-translate-y-1 active:scale-[0.985] transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${sub.color || 'from-indigo-500 to-indigo-700'} text-white flex items-center justify-center shadow-md shadow-indigo-500/10 group-hover:scale-105 transition-transform`}>
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800">
                      {sub.chapters_count || 1} {isMl ? 'അധ്യായങ്ങൾ' : 'Chapters'}
                    </span>
                  </div>

                  {/* Subject Title */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {isMl ? sub.name_ml : sub.name}
                  </h3>

                  <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                    {isMl ? sub.name : sub.name_ml}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {isMl ? 'സ്ലൈഡുകൾ കാണുക' : 'View Slide Decks'}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>{isMl ? 'തുടങ്ങാം' : 'Open'}</span>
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
