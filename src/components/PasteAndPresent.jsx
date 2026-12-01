import React, { useState, useEffect } from 'react';
import {
  Copy,
  Check,
  Presentation,
  Sparkles,
  BookOpen,
  ArrowRight,
  Trash2,
  Bookmark,
  FileText,
  Lightbulb,
  Info,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const DEFAULT_AI_PROMPT = `Act as an expert classroom curriculum teacher and educational content designer.
I want you to convert the attached textbook material / lesson notes into an interactive, engaging classroom slide deck in standard Markdown (.md).

Target Details:
- Class / Standard: [ENTER CLASS, e.g., Class 10 / Class 8]
- Subject: [ENTER SUBJECT, e.g., Physics / Biology / Malayalam / English]
- Chapter Name: [ENTER CHAPTER NAME]
- Medium / Language: [ENTER MEDIUM, e.g., Malayalam or English; for Language subjects like English/Malayalam/Hindi, provide a single version]

Formatting Guidelines:
1. Separate each slide using three hyphens (---) on a new line.
2. Each slide must begin with a clear heading (e.g., "## 1. Concept Title").
3. Keep bullet points concise, high-contrast, and easy to read on a classroom smartboard or projector.
4. Include tables, key formulas, and comparisons where applicable.
5. At the end of slides with complex ideas, include a pedagogical tip:
   💡 **Teacher Tip:** [Add a quick discussion question, classroom activity, or mnemonic for students]
6. Conclude the final slide with a "Classroom Activity & Discussion Questions" summary.

Now, here is my source text / lesson notes to convert:
[PASTE YOUR TEXTBOOK OR LESSON TEXT HERE]`;

const SAMPLE_MARKDOWN = `# Gravitation & Planetary Motion
### Class 9 Physics • Interactive Slide Deck

---

## 1. Universal Law of Gravitation

Every particle in the universe attracts every other particle with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them.

### Formula:
$$F = G \\frac{m_1 m_2}{r^2}$$

- $F$ = Gravitational force (Newtons, $N$)
- $G$ = Universal Gravitational Constant ($6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$)
- $m_1, m_2$ = Masses of interacting bodies ($kg$)
- $r$ = Distance between their centers ($m$)

💡 **Teacher Tip:** Drop a book and a piece of paper in class to spark discussion about gravity vs air resistance.

---

## 2. Acceleration Due to Gravity ($g$)

When an object falls freely towards the earth under gravity alone, its acceleration is called **Acceleration Due to Gravity**.

- **Standard value on Earth surface:** $g \\approx 9.8 \\text{ m/s}^2$
- **Relation with $G$:**
  $$g = \\frac{G M}{R^2}$$

| Location | Value of $g$ | Reason |
| :--- | :--- | :--- |
| **Poles** | Maximum (~$9.83 \\text{ m/s}^2$) | Distance to Earth center is smaller |
| **Equator** | Minimum (~$9.78 \\text{ m/s}^2$) | Equatorial radius is larger |
| **Earth Center** | $0 \\text{ m/s}^2$ | Symmetrical mass pull cancels out |

---

## 3. Mass vs Weight: Key Distinctions

| Characteristic | Mass ($m$) | Weight ($W$) |
| :--- | :--- | :--- |
| **Definition** | Measure of the quantity of matter in a body | Gravitational pull exerted on the body ($W = mg$) |
| **Type of Quantity** | Scalar quantity | Vector quantity (directed towards center) |
| **Unit** | Kilogram ($kg$) | Newton ($N$) |
| **Changeability** | Constant everywhere in universe | Varies with value of $g$ (e.g. $1/6$ on Moon) |

> [!NOTE]
> An astronaut with a mass of $60\\text{ kg}$ on Earth still has a mass of $60\\text{ kg}$ on the Moon, but their weight drops from $588\\text{ N}$ to only $98\\text{ N}$!

---

## 4. Classroom Review & Questions

**Quick Quiz for Students:**
1. Why does a person weigh less on the Moon than on Earth?
2. If the distance between two masses is doubled, by what factor does the gravitational attraction change?
3. What is the weight of a $10\\text{ kg}$ object at the center of the Earth?

📝 **Checklist:**
- [x] State Newton's Law of Universal Gravitation
- [x] Differentiate between $g$ and $G$
- [x] Compare Mass vs Weight with real-world examples`;

export default function PasteAndPresent({ onPresent, onBack, currentLang }) {
  const isMl = currentLang === 'ml';

  const [title, setTitle] = useState('');
  const [markdownContent, setMarkdownContent] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showPromptDetails, setShowPromptDetails] = useState(true);
  const [savedNotes, setSavedNotes] = useState([]);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'saved'

  // Load saved notes from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('padashala_personal_notes');
      if (stored) {
        setSavedNotes(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load local personal notes:', e);
    }
  }, []);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(DEFAULT_AI_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  const handleLoadSample = () => {
    setTitle('Gravitation & Planetary Motion (Class 9 Physics)');
    setMarkdownContent(SAMPLE_MARKDOWN);
  };

  const handleSaveNote = () => {
    if (!markdownContent.trim()) return;
    const newNote = {
      id: 'note_' + Date.now(),
      title: title.trim() || 'Untitled Presentation (' + new Date().toLocaleDateString() + ')',
      content: markdownContent,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      slidesCount: (markdownContent.split(/\n\s*---\s*\n/).length) || 1
    };

    const updated = [newNote, ...savedNotes];
    setSavedNotes(updated);
    localStorage.setItem('padashala_personal_notes', JSON.stringify(updated));
    alert(isMl ? 'നോട്ട് വിജയകരമായി സൂക്ഷിച്ചു!' : 'Presentation saved to your Personal Notes!');
  };

  const handleDeleteSavedNote = (id) => {
    const updated = savedNotes.filter((n) => n.id !== id);
    setSavedNotes(updated);
    localStorage.setItem('padashala_personal_notes', JSON.stringify(updated));
  };

  const handleStartPresentation = () => {
    if (!markdownContent.trim()) {
      alert(isMl ? 'ദയവായി മാർക്ക്ഡൗൺ ഉള്ളടക്കം നൽകുക' : 'Please paste or write your Markdown content first!');
      return;
    }

    const pseudoChapter = {
      id: 'custom_paste_' + Date.now(),
      title: title.trim() || 'Custom Presentation',
      title_ml: title.trim() || 'കസ്റ്റം പ്രസന്റേഷൻ',
      description: 'Presented via Paste & Present mode',
      description_ml: 'പേസ്റ്റ് & പ്രസന്റ് മോഡ് വഴി അവതരിപ്പിക്കുന്നത്',
      rawMarkdown: markdownContent, // Pass directly
      files: {}
    };

    onPresent(pseudoChapter);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800 text-xs font-bold">
              Instant Presentation Mode
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isMl ? 'പേസ്റ്റ് & പ്രസന്റ് (Paste & Present)' : 'Paste & Present Mode'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {isMl
              ? 'ഏതൊരു മാർക്ക്ഡൗൺ നോട്ടും പേസ്റ്റ് ചെയ്ത് തത്സമയം സ്ലൈഡ് പ്രസന്റേഷനായി ക്ലാസ്സിൽ അവതരിപ്പിക്കാം.'
              : 'Paste your classroom notes or AI-generated Markdown and present them immediately on smartboards or projectors.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {savedNotes.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'saved' ? 'editor' : 'saved')}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Bookmark className="w-4 h-4 text-indigo-500" />
              <span>{isMl ? `സേവ് ചെയ്ത നോട്ടുകൾ (${savedNotes.length})` : `My Saved Notes (${savedNotes.length})`}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
          >
            ← {isMl ? 'ഡാഷ്‌ബോർഡിലേക്ക്' : 'Back to Dashboard'}
          </button>
        </div>
      </div>

      {/* Guidance & Step-by-Step Instructions Box */}
      <section className="bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/50 dark:from-slate-900 dark:via-slate-900/90 dark:to-indigo-950/30 rounded-3xl p-6 sm:p-8 border border-indigo-100 dark:border-indigo-900/50 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {isMl ? 'ലളിതമായ 4 ഘട്ടങ്ങളിലൂടെ സ്ലൈഡ് നിർമ്മിക്കാം' : 'How It Works: 4 Simple Steps with AI'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isMl ? 'താഴെയുള്ള പ്രോംപ്റ്റ് കോപ്പി ചെയ്ത് ChatGPT, Claude അല്ലെങ്കിൽ Gemini ൽ ഉപയോഗിക്കുക' : 'Copy the standardized prompt below and feed your textbook pages to any AI'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPromptDetails(!showPromptDetails)}
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>{showPromptDetails ? (isMl ? 'ചുരുക്കുക' : 'Collapse') : (isMl ? 'വിശദാംശങ്ങൾ കാണുക' : 'View Prompt')}</span>
            {showPromptDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs space-y-1">
            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">Step 1</span>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">
              {isMl ? 'പ്രോംപ്റ്റ് കോപ്പി ചെയ്യുക' : 'Copy AI Prompt'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              {isMl ? 'താഴെയുള്ള ബോക്സിൽ നിന്ന് "Copy Prompt" ബട്ടൺ ക്ലിക്ക് ചെയ്യുക.' : 'Click the button below to copy our pre-tested prompt template.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs space-y-1">
            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">Step 2</span>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">
              {isMl ? 'പാഠപുസ്തക വിവരം നൽകുക' : 'Give Textbook Material'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              {isMl ? 'നിങ്ങളുടെ AI-ക്ക് (Gemini/ChatGPT) പാഠഭാഗത്തിന്റെ പേരും ടെക്സ്റ്റ്ബുക്ക് പേജുകളും നൽകുക.' : 'Provide the chapter text or page images to your AI along with the prompt.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs space-y-1">
            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">Step 3</span>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">
              {isMl ? 'ഭാഷ / മീഡിയം വ്യക്തമാക്കുക' : 'Specify Medium / Subject'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              {isMl
                ? 'സയൻസ്/ഗണിത വിഷയങ്ങൾക്ക് മലയാളം അല്ലെങ്കിൽ ഇംഗ്ലീഷ് മീഡിയം വ്യക്തമാക്കുക. ഭാഷാ വിഷയങ്ങൾക്ക് ഒരു പതിപ്പ് മാത്രം മതി.'
                : 'Specify Malayalam or English medium for Science/Maths. Language subjects only need one version.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs space-y-1">
            <span className="font-extrabold text-indigo-600 dark:text-indigo-400">Step 4</span>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">
              {isMl ? 'ഇവിടെ പേസ്റ്റ് ചെയ്യുക' : 'Paste & Present!'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              {isMl ? 'ലഭിച്ച മാർക്ക്ഡൗൺ താഴെ പേസ്റ്റ് ചെയ്ത് തത്സമയം പ്രസന്റേഷൻ ആരംഭിക്കാം.' : 'Paste the generated markdown below and launch instant fullscreen slides.'}
            </p>
          </div>
        </div>

        {/* Ready to Copy Prompt Box */}
        {showPromptDetails && (
          <div className="space-y-2 pt-2 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isMl ? 'തയ്യാറാക്കിയ AI പ്രോംപ്റ്റ് (Ready-to-Copy Prompt):' : 'Ready-to-Copy Classroom AI Prompt:'}</span>
              </span>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-xs cursor-pointer ${
                  copiedPrompt
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20'
                }`}
              >
                {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPrompt ? (isMl ? 'കോപ്പി ചെയ്തു!' : 'Copied to Clipboard!') : (isMl ? 'പ്രോംപ്റ്റ് കോപ്പി ചെയ്യുക' : 'Copy AI Prompt')}</span>
              </button>
            </div>

            <pre className="p-4 rounded-2xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto whitespace-pre-wrap border border-slate-800 max-h-48 leading-relaxed selection:bg-indigo-600 selection:text-white">
              {DEFAULT_AI_PROMPT}
            </pre>
          </div>
        )}
      </section>

      {/* Saved Notes Drawer View (if active) */}
      {activeTab === 'saved' ? (
        <section className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-indigo-500" />
              <span>{isMl ? 'നിങ്ങൾ സൂക്ഷിച്ച വ്യക്തിഗത നോട്ടുകൾ' : 'My Saved Personal Notes'}</span>
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('editor')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              ← {isMl ? 'പുതിയ നോട്ട് എഡിറ്ററിലേക്ക്' : 'Back to Editor'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savedNotes.map((note) => (
              <div
                key={note.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>{note.createdAt}</span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {note.slidesCount} {isMl ? 'സ്ലൈഡുകൾ' : 'Slides'}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                    {note.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  <button
                    type="button"
                    onClick={() => handleDeleteSavedNote(note.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs transition-colors"
                    title="Delete Note"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTitle(note.title);
                        setMarkdownContent(note.content);
                        setActiveTab('editor');
                      }}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const pseudoChapter = {
                          id: note.id,
                          title: note.title,
                          title_ml: note.title,
                          description: 'Custom Personal Note',
                          description_ml: 'വ്യക്തിഗത നോട്ട്',
                          rawMarkdown: note.content,
                          files: {}
                        };
                        onPresent(pseudoChapter);
                      }}
                      className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-1"
                    >
                      <Presentation className="w-3.5 h-3.5" />
                      <span>Present</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        /* Markdown Editor & Paste Box */
        <section className="bg-white dark:bg-slate-800/90 rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          
          {/* Top Inputs: Title & Quick Sample */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex-1">
              <label htmlFor="presentation-title" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isMl ? 'അധ്യായത്തിന്റെ പേര് / വിഷയം (Presentation Title)' : 'Subject & Chapter Title'}
              </label>
              <input
                id="presentation-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isMl ? 'ഉദാ: പത്താം ക്ലാസ്സ് ഭൗതികശാസ്ത്രം - വൈദ്യുതപ്രവാഹത്തിന്റെ ഫലങ്ങൾ' : 'e.g., Class 10 Physics: Effects of Electric Current'}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>

            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={handleLoadSample}
                className="px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors shrink-0"
              >
                {isMl ? 'മാതൃകാ നോട്ട് ലോഡ് ചെയ്യുക' : 'Load Example Deck'}
              </button>
            </div>
          </div>

          {/* Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1.5 text-xs text-slate-500 dark:text-slate-400">
              <label htmlFor="markdown-textarea" className="font-semibold text-slate-700 dark:text-slate-300">
                {isMl ? 'മാർക്ക്ഡൗൺ ഉള്ളടക്കം ഇവിടെ പേസ്റ്റ് ചെയ്യുക (Markdown Content)' : 'Paste Markdown Content (Delimit slides with ---):'}
              </label>
              <span>{markdownContent.length} characters</span>
            </div>

            <textarea
              id="markdown-textarea"
              rows={14}
              value={markdownContent}
              onChange={(e) => setMarkdownContent(e.target.value)}
              placeholder={`# Your Slide Title\n### Subtitle or Topic\n\n---\n\n## 1. Key Concept\n- Point 1\n- Point 2 with explanation\n\n💡 **Teacher Tip:** Ask students to discuss this concept\n\n---\n\n## 2. Next Slide Title\n...`}
              className="w-full p-4 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all leading-relaxed"
            />
          </div>

          {/* Actions Bar */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleSaveNote}
                disabled={!markdownContent.trim()}
                className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 w-full sm:w-auto justify-center"
              >
                <Bookmark className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isMl ? 'സേവ് ചെയ്തു വെക്കുക' : 'Save to Personal Notes'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTitle('');
                  setMarkdownContent('');
                }}
                disabled={!markdownContent && !title}
                className="px-3 py-2.5 text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {isMl ? 'മായ്ക്കുക' : 'Clear'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleStartPresentation}
              disabled={!markdownContent.trim()}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              <span>{isMl ? 'സ്ലൈഡ് പ്രസന്റേഷൻ തുടങ്ങുക' : 'Start Presentation Now'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </section>
      )}

    </div>
  );
}
