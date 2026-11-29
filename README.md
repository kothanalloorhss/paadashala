# പാഠശാല (Padashala) — Digital Classroom & Slide Presentation Hub

A clean, modern React web dashboard built for **Kothanalloor Higher Secondary School (HSS)** to organize curriculum notes and present them as interactive slide decks on classroom projectors and smartboards.

Live Deployment: [https://kothanalloorhss.github.io/paadashala/](https://kothanalloorhss.github.io/paadashala/)

---

## 🌟 Key Features

1. **Intuitive Hierarchical Navigation**:
   - **Home Page**: Displays classes (Class 5 to Class 10 / SSLC) with curriculum metadata and topic badges.
   - **Class View**: Shows available subjects (Physics, Chemistry, Biology, Mathematics, Social Science, Basic Science).
   - **Subject View**: Lists syllabus chapters with duration, topics covered, and slide counts.
   - **Slide Presentation View**: Launches an interactive, distraction-free slide deck parsed directly from Markdown (`.md`).

2. **Dual-Medium / Bilingual Support (മലയാളം & English)**:
   - Each chapter contains dedicated Markdown notes in both **Malayalam** and **English**.
   - Switch language at any time with the top bar toggle (`M` key) without losing your current slide position.

3. **Classroom Slide Presentation Engine**:
   - **Markdown-Powered**: Uses standard markdown (`---` slide delimiters, lists, tables, callouts, formulas).
   - **Presentation / Fullscreen Mode (`F` key)**: One-click native fullscreen for smartboards and projectors.
   - **Slide Navigation**: Next / Previous buttons, progress bar, and keyboard shortcuts (`Arrow` keys, `Space`, `PageUp/Down`).
   - **Slide Overview Modal (`O` key)**: Visual thumbnail selector to jump to any slide instantly.
   - **Teacher Notes & Pedagogical Tips (`T` key)**: Collapsible drawer for discussion prompts and classroom activities.
   - **Classroom Themes**: Whiteboard (Clean Light), Smartboard (Dark Slate), and Chalkboard (Classic Green).
   - **Adjustable Text Size**: Easy-to-read typography for backbench students.

4. **Global Curriculum Search (`Ctrl + K`)**:
   - Search across classes, subjects, chapters, and topics in both Malayalam and English.

---

## 📂 Simple & Organized Project Structure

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
│           │   │   ├── ch01_electric_current_en.md
│           │   │   ├── ch01_electric_current_ml.md
│           │   │   ├── ch02_magnetic_effect_en.md
│           │   │   └── ch02_magnetic_effect_ml.md
│           │   ├── chemistry/
│           │   ├── biology/
│           │   └── maths/
│           ├── class_09/
│           ├── class_08/
│           ├── class_07/
│           ├── class_06/
│           └── class_05/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Header with search, medium toggle & theme
│   │   ├── Breadcrumb.jsx          # Accessible breadcrumb trail
│   │   ├── ClassGrid.jsx           # Class selector view
│   │   ├── SubjectGrid.jsx         # Subject selector view
│   │   ├── ChapterList.jsx         # Chapter listing view
│   │   ├── SlidePresenter.jsx      # Slide presentation view & controls
│   │   ├── SlideOverviewModal.jsx  # Slide thumbnail drawer
│   │   ├── GlobalSearchModal.jsx   # Ctrl+K curriculum search
│   │   └── LanguageSwitcher.jsx    # Bilingual medium toggle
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

## 🚀 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
Production assets are generated in the `dist/` directory.

---

## 📝 How to Add New Chapters or Notes

1. Create your Markdown note file under `public/content/notes/class_XX/<subject>/`:
   - For English: `chapter_name_en.md`
   - For Malayalam: `chapter_name_ml.md`
2. Separate slides using `---` (three hyphens on a line by itself).
3. Register the new chapter in `public/content/catalog.json` under `chapters["class_XX_<subject>"]`.
4. Commit and push to `main` — GitHub Actions will automatically rebuild and deploy to GitHub Pages!

---

Developed with ❤️ for **Kothanalloor HSS**.
