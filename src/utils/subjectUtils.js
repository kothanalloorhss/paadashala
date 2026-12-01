export const LANGUAGE_SUBJECT_IDS = new Set([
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

/**
 * Returns true if the given subject ID represents a language subject
 * (which only has a single note version rather than dual English/Malayalam mediums).
 */
export function isLanguageSubject(subjectId) {
  if (!subjectId) return false;
  const normalized = String(subjectId).toLowerCase().trim();
  if (LANGUAGE_SUBJECT_IDS.has(normalized)) return true;
  return normalized.startsWith('malayalam');
}
