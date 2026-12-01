import React from 'react';
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Layers,
  Sparkles,
  FilePlus2,
  MessageCircle,
  HelpCircle,
  Share2
} from 'lucide-react';
import { WHATSAPP_CONTACT_URL } from './Navbar';

function WhatsAppIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function ClassGrid({
  classes,
  subjectsByClass,
  currentLang,
  onSelectClass,
  onOpenPasteAndPresent
}) {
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
              ? 'ക്ലാസ്സുകൾ തിരഞ്ഞെടുത്ത് അധ്യായങ്ങൾ തുറക്കൂ. മലയാളത്തിലും ഇംഗ്ലീഷിലും പ്രസന്റേഷൻ മോഡിൽ എളുപ്പത്തിൽ പഠിക്കാം, പഠിപ്പിക്കാം. സ്വന്തം നോട്ടുകൾ പ്രസന്റ് ചെയ്യാൻ പേസ്റ്റ് & പ്രസന്റ് മോഡ് ഉപയോഗിക്കൂ.'
              : 'Select a class below to explore subjects, view chapter notes in Markdown, and launch interactive slide presentations anytime with bilingual support.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenPasteAndPresent}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-xs sm:text-sm hover:bg-indigo-50 transition-all shadow-md cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4 text-indigo-600" />
              <span>{isMl ? 'പേസ്റ്റ് & പ്രസന്റ് മോഡ്' : 'Paste & Present My Notes'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
            </button>

            <a
              href={WHATSAPP_CONTACT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm transition-all border border-emerald-400/30"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{isMl ? 'നോട്ടുകൾ പങ്കുവെക്കാൻ വാട്സാപ്പ്' : 'Share Notes on WhatsApp'}</span>
            </a>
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
                role="button"
                tabIndex={0}
                onClick={() => onSelectClass(cls.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectClass(cls.id);
                  }
                }}
                aria-label={`${isMl ? cls.title_ml : cls.title} - ${subjects.length} subjects`}
                className="group relative bg-white dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shadow-sm hover:shadow-xl hover:-translate-y-1 active:scale-[0.985] transition-all duration-200 cursor-pointer flex flex-col justify-between"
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

      {/* Contributor Callout Banner */}
      <section className="bg-emerald-50/60 dark:bg-emerald-950/30 rounded-3xl p-6 border border-emerald-200/80 dark:border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <WhatsAppIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              {isMl ? 'അധ്യാപകർക്കും കൂട്ടുകാർക്കും സ്വാഗതം!' : 'Collaborate with Padashala'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {isMl
                ? 'നിങ്ങളുടെ സ്കൂളിലെ ക്ലാസ്സ് നോട്ടുകളോ പ്രസന്റേഷൻ സ്ലൈഡുകളോ പാഠശാലയിൽ ഉൾപ്പെടുത്താൻ ഞങ്ങളുമായി വാട്സാപ്പിൽ പങ്കുവെക്കൂ.'
                : 'Are you a teacher or student? Share your classroom notes or slide decks with us via WhatsApp to include in Padashala.'}
            </p>
          </div>
        </div>

        <a
          href={WHATSAPP_CONTACT_URL}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all shrink-0 flex items-center gap-2"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{isMl ? 'വാട്സാപ്പിൽ മെസ്സേജ് അയക്കുക' : 'Chat on WhatsApp'}</span>
        </a>
      </section>
    </div>
  );
}
