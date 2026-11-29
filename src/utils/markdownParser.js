/**
 * Parses markdown notes into an array of slide objects.
 * Supports splitting by '---' (standard markdown horizontal rule / slide delimiter)
 * or fallback by top-level headers.
 */
export function parseMarkdownToSlides(markdownText) {
  if (!markdownText || typeof markdownText !== 'string') {
    return [];
  }

  // Normalize line breaks
  const normalized = markdownText.replace(/\r\n/g, '\n');

  // Split on horizontal rules used as slide separators: \n---\n or \n***\n
  const rawSections = normalized.split(/\n\s*---\s*\n|\n\s*\*\*\*\s*\n/);

  // If no slide delimiters were used, fallback to major heading splits
  let sections = rawSections;
  if (sections.length <= 1) {
    // Try splitting by ## (level 2 headers)
    const headerSplit = normalized.split(/(?=\n##\s+)/);
    if (headerSplit.length > 1) {
      sections = headerSplit;
    }
  }

  return sections.map((sec, index) => {
    const trimmed = sec.trim();
    
    // Extract slide title (first # or ## line)
    const titleMatch = trimmed.match(/^#+\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].replace(/[*_~`]/g, '').trim() : `Slide ${index + 1}`;

    // Extract teacher notes / tips if present
    // Matches patterns like: 💡 **Teacher Tip:** ... or > [!NOTE] ... or Speaker Notes: ...
    let notes = [];
    const noteMatches = trimmed.matchAll(/(?:💡|\ud83d\udca1)\s*\*{0,2}(?:Teacher Tip|അധ്യാപക നിർദ്ദേശം|Notes?)\*{0,2}:?\s*([^\n\r]+)/gi);
    for (const m of noteMatches) {
      notes.push(m[1].trim());
    }

    return {
      index,
      slideNumber: index + 1,
      title,
      rawContent: trimmed,
      notes: notes.length > 0 ? notes : null
    };
  }).filter(s => s.rawContent.length > 0);
}
