import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_DIR = path.resolve(__dirname, '..');
const CATALOG_PATH = path.join(BASE_DIR, 'public', 'content', 'catalog.json');
const NOTES_DIR = path.join(BASE_DIR, 'public', 'content', 'notes');
const ROOT_NOTES_DIR = path.join(BASE_DIR, 'notes');

const LANGUAGE_SUBJECT_IDS = new Set([
  'english',
  'hindi',
  'malayalam',
  'malayalam_i',
  'malayalam_ii',
  'arabic',
  'sanskrit',
  'urdu',
  'tamil',
  'kannada'
]);

function isLanguageSubject(subId) {
  const normalized = String(subId || '').toLowerCase().trim();
  return LANGUAGE_SUBJECT_IDS.has(normalized) || normalized.startsWith('malayalam');
}

// 1. Sync notes from root `notes/` to `public/content/notes/`
if (fs.existsSync(ROOT_NOTES_DIR)) {
  function copyRecursiveSync(src, dest) {
    const exists = fs.existsSync(src);
    const stats = exists && fs.statSync(src);
    const isDirectory = exists && stats.isDirectory();
    if (isDirectory) {
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
      fs.readdirSync(src).forEach((childItemName) => {
        copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
      });
    } else {
      if (!fs.existsSync(dest) || fs.statSync(src).mtime > fs.statSync(dest).mtime) {
        fs.copyFileSync(src, dest);
      }
    }
  }
  copyRecursiveSync(ROOT_NOTES_DIR, NOTES_DIR);
}

// 2. Read catalog.json
if (!fs.existsSync(CATALOG_PATH)) {
  console.error("catalog.json not found at", CATALOG_PATH);
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf-8'));
if (!catalog.chapters) catalog.chapters = {};

// Helper: Scan classes and subjects
const classes = fs.readdirSync(NOTES_DIR).filter(item => {
  return fs.statSync(path.join(NOTES_DIR, item)).isDirectory() && item.startsWith('class_');
});

for (const cls of classes) {
  const clsPath = path.join(NOTES_DIR, cls);
  const subjects = fs.readdirSync(clsPath).filter(item => {
    return fs.statSync(path.join(clsPath, item)).isDirectory();
  });

  for (const sub of subjects) {
    const subPath = path.join(clsPath, sub);
    const mdFiles = fs.readdirSync(subPath).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'readme.md');

    if (mdFiles.length === 0) continue;

    const key = `${cls}_${sub}`;
    if (!catalog.chapters[key]) {
      catalog.chapters[key] = [];
    }

    const isLangSub = isLanguageSubject(sub);

    // Group files by base chapter name (strip _en or _ml only for non-language subjects)
    const chapterGroups = {};

    for (const file of mdFiles) {
      const fullPath = path.join(subPath, file);
      const content = fs.readFileSync(fullPath, 'utf-8');

      const baseName = file.replace(/\.md$/, '');
      const relativeWebPath = `content/notes/${cls}/${sub}/${file}`;

      if (isLangSub) {
        // Language subjects (English, Malayalam, Hindi, etc.) always have only one version
        const cleanBase = baseName.replace(/_(en|ml)$/, '');
        if (!chapterGroups[cleanBase]) chapterGroups[cleanBase] = { files: {}, content: {}, singleVersion: true };
        chapterGroups[cleanBase].files['single'] = relativeWebPath;
        chapterGroups[cleanBase].content['single'] = content;
      } else if (baseName.endsWith('_ml')) {
        const cleanBase = baseName.slice(0, -3);
        if (!chapterGroups[cleanBase]) chapterGroups[cleanBase] = { files: {}, content: {}, singleVersion: false };
        chapterGroups[cleanBase].files['ml'] = relativeWebPath;
        chapterGroups[cleanBase].content['ml'] = content;
      } else if (baseName.endsWith('_en')) {
        const cleanBase = baseName.slice(0, -3);
        if (!chapterGroups[cleanBase]) chapterGroups[cleanBase] = { files: {}, content: {}, singleVersion: false };
        chapterGroups[cleanBase].files['en'] = relativeWebPath;
        chapterGroups[cleanBase].content['en'] = content;
      } else {
        // General single file without language suffix
        if (!chapterGroups[baseName]) chapterGroups[baseName] = { files: {}, content: {}, singleVersion: true };
        chapterGroups[baseName].files['single'] = relativeWebPath;
        chapterGroups[baseName].content['single'] = content;
      }
    }

    // Process each chapter group into catalog.chapters[key]
    for (const [baseName, grp] of Object.entries(chapterGroups)) {
      const primaryContent = grp.content.single || grp.content.en || grp.content.ml || Object.values(grp.content)[0];
      
      // Extract title from first # heading
      const titleMatch = primaryContent.match(/^#+\s+(.+)$/m);
      let title = titleMatch ? titleMatch[1].replace(/[*_~`]/g, '').trim() : baseName.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      
      let title_ml = title;
      if (grp.content.ml) {
        const mlMatch = grp.content.ml.match(/^#+\s+(.+)$/m);
        if (mlMatch) title_ml = mlMatch[1].replace(/[*_~`]/g, '').trim();
      }

      // Extract brief description or first paragraph
      let desc = '';
      const lines = primaryContent.split('\n').filter(l => l.trim().length > 0 && !l.startsWith('#') && !l.startsWith('---'));
      if (lines.length > 0) {
        desc = lines[0].replace(/[*_~`]/g, '').slice(0, 150);
      } else {
        desc = `Classroom notes and slide deck for ${title}.`;
      }

      // Count slides
      const slidesCount = (primaryContent.split(/\n\s*---\s*\n/).length) || 1;

      // Check if chapter already exists in catalog
      const existingIdx = catalog.chapters[key].findIndex(
        c =>
          c.id === baseName ||
          (c.files &&
            ((grp.files.en && c.files.en === grp.files.en) ||
              (grp.files.ml && c.files.ml === grp.files.ml) ||
              (grp.files.single && (c.files.single === grp.files.single || c.files.en === grp.files.single || c.files.ml === grp.files.single))))
      );

      const chapterEntry = {
        id: baseName,
        number: existingIdx >= 0 ? (catalog.chapters[key][existingIdx].number || existingIdx + 1) : catalog.chapters[key].length + 1,
        title: title,
        title_ml: title_ml,
        description: desc,
        description_ml: desc,
        slides_count: slidesCount,
        duration: `${Math.max(15, slidesCount * 6)} mins`,
        single_version: grp.singleVersion || isLangSub,
        files: grp.files
      };

      if (existingIdx >= 0) {
        catalog.chapters[key][existingIdx] = {
          ...catalog.chapters[key][existingIdx],
          ...chapterEntry,
          files: grp.files
        };
      } else {
        catalog.chapters[key].push(chapterEntry);
      }
    }

    // Update subject chapter count
    if (catalog.subjects[cls]) {
      const subObj = catalog.subjects[cls].find(s => s.id === sub);
      if (subObj) {
        subObj.chapters_count = catalog.chapters[key].length;
      }
    }
  }
}

// 3. Save updated catalog.json
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2), 'utf-8');
console.log("Successfully scanned and updated catalog.json with all discovered markdown chapters!");
