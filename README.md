# പാഠശാല (Padashala) — Digital Classroom & Slide Presentation Hub

A clean, modern React web dashboard built for **Kothanalloor Higher Secondary School (HSS)** to organize curriculum notes and present them as interactive slide decks on classroom projectors and smartboards.

Live Deployment: [https://kothanalloorhss.github.io/paadashala/](https://kothanalloorhss.github.io/paadashala/)

---

## 🌟 Key Features & Workflow

1. **Hierarchy & Flexible Curriculum**:
   - **Home Page**: Displays classes from Class 5 to Class 10 (SSLC).
   - **Class View**: Displays subjects suited to each level (Science, Mathematics, Languages, Social Science).
   - **Flexible Subject Structure**:
     - **Languages (Malayalam, English)**: Literary units, prose, poetry, author profiles, and vocabulary without rigid templates.
     - **Science (Physics, Chemistry, Biology)**: Concepts, experimental observations, and formulas.
     - **Mathematics**: Step-by-step theorems and arithmetic progressions.
   - **Subject View**: Lists syllabus chapters with duration, topics covered, and slide counts.
   - **Slide Presentation View**: Launches an interactive, distraction-free slide deck parsed directly from Markdown (`.md`).
   - **Dual-Medium Toggle**: Seamless switcher between **Malayalam** and **English** versions whenever available without losing active slide position.

2. **Paste & Present Mode (with AI Prompt)**:
   - Paste any Markdown notes and present immediately in the browser on a smartboard or projector.
   - **Ready-to-Copy AI Prompt**: A built-in, 1-click prompt template designed for teachers to feed their textbook pages/notes to ChatGPT, Gemini, or Claude.
   - **Step-by-step Guidance**: Explains how to provide the subject, chapter name, and language medium to the AI.
   - **Local Personal Notes**: Teachers can save their pasted presentations locally in their browser (`localStorage`) for quick access in classrooms anytime.

3. **Smartboard & Classroom Slide Presentation Engine**:
   - **Markdown-Driven Slides**: Slides separated with `---` delimiters, supporting tables, LaTeX mathematical equations, callouts, and bullet points.
   - **Presentation / Fullscreen Mode (<kbd>F</kbd>)**: Native browser fullscreen mode with zero distractions.
   - **Slide Navigation**: Next / Previous buttons, animated progress bar, and keyboard shortcuts (<kbd>→</kbd>, <kbd>←</kbd>, <kbd>Space</kbd>).
   - **Slide Overview Modal (<kbd>O</kbd>)**: Thumbnail drawer to jump directly to any slide.
   - **Teacher Notes & Pedagogical Tips (<kbd>T</kbd>)**: Collapsible drawer for discussion prompts and classroom activities.
   - **Classroom Display Themes**: Whiteboard (Clean Light), Smartboard (Midnight Navy), and Chalkboard (Classic Green).
   - **Overflow & Spacing Protection**: Strict vertical height budgeting and smooth scrolling so long text never hides navigation buttons or spills outside slide boundaries.

4. **WhatsApp Collaboration Link**:
   - Quick WhatsApp link (`https://wa.me/YOUR_NUMBER`) for teachers and students who want to share notes or collaborate on slide decks.

5. **Global Curriculum Search (<kbd>Ctrl + K</kbd>)**:
   - Instant search across classes, subjects, chapters, and topics in both Malayalam and English.

---

## 📂 Project Structure

```
paadashala/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated GitHub Pages deploy workflow
├── public/
│   ├── .nojekyll                   # Bypasses Jekyll on GitHub Pages
│   └── content/
│       ├── catalog.json            # Central syllabus & metadata index
│       └── notes/                  # Markdown curriculum notes by class & subject
│           ├── class_10/
│           │   ├── physics/
│           │   ├── chemistry/
│           │   ├── biology/
│           │   ├── maths/
│           │   ├── malayalam/
│           │   └── english/
│           ├── class_09/
│           ├── class_08/
│           ├── class_07/
│           ├── class_06/
│           └── class_05/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Header with search, Paste & Present, WhatsApp & theme
│   │   ├── Breadcrumb.jsx          # Accessible breadcrumb trail
│   │   ├── ClassGrid.jsx           # Class selector view with Paste & Present banner
│   │   ├── SubjectGrid.jsx         # Subject selector view
│   │   ├── ChapterList.jsx         # Chapter listing view
│   │   ├── SlidePresenter.jsx      # Slide presentation view & controls
│   │   ├── SlideOverviewModal.jsx  # Slide thumbnail drawer
│   │   ├── GlobalSearchModal.jsx   # Ctrl+K curriculum search
│   │   ├── LanguageSwitcher.jsx    # Bilingual medium toggle
│   │   └── PasteAndPresent.jsx     # Paste & Present mode with ready-to-copy AI prompt
│   ├── data/
│   │   └── embeddedCatalog.js      # Embedded fallback catalog
│   ├── utils/
│   │   └── markdownParser.js       # Splits markdown notes into slide cards
│   ├── App.jsx                     # Root application coordinator & routing
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Tailwind styling & animations
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## ⌨️ Presentation Keyboard Shortcuts Reference

| Shortcut | Action |
| :--- | :--- |
| <kbd>→</kbd> / <kbd>Space</kbd> / <kbd>PageDown</kbd> | Next slide |
| <kbd>←</kbd> / <kbd>PageUp</kbd> | Previous slide |
| <kbd>F</kbd> | Toggle Fullscreen / Presentation Mode |
| <kbd>M</kbd> / <kbd>L</kbd> | Quick toggle Medium (മലയാളം / English) |
| <kbd>O</kbd> | Open Slide Overview grid modal |
| <kbd>T</kbd> | Toggle Teacher Tips & Pedagogical Notes |
| <kbd>Ctrl + K</kbd> | Open Global Curriculum Search |
| <kbd>Esc</kbd> | Close modals / Exit fullscreen |

---

## 🚀 How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build
```

---

Developed with ❤️ for **Kothanalloor HSS**.
