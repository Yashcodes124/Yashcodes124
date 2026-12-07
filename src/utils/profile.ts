import type { StackCategory, TechItem } from '../data/profileData';

export interface ParsedReadmeSummary {
  lineCount: number;
  wordCount: number;
  sectionTitles: string[];
  badgeCount: number;
  focusBullets: string[];
  quoteText: string | null;
  quoteAuthor: string | null;
}

export function filterTechStack(
  items: readonly TechItem[],
  category: StackCategory,
  query: string
): TechItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.role.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      item.usage.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getCategoryCounts(
  items: readonly TechItem[]
): Record<StackCategory, number> {
  const counts: Record<StackCategory, number> = {
    all: items.length,
    frontend: 0,
    backend: 0,
    languages: 0,
    devops: 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}

function stripLeadingDecoration(heading: string): string {
  return heading
    .replace(/^#+\s*/, '')
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .replace(/:\s*$/, '')
    .trim();
}

export function parseReadmeDocument(rawMarkdown: string): ParsedReadmeSummary {
  const lines = rawMarkdown.split(/\r?\n/);
  const sectionTitles: string[] = [];
  const focusBullets: string[] = [];
  let badgeCount = 0;
  let inFocusSection = false;
  let quoteText: string | null = null;
  let quoteAuthor: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();

    if (/^#{1,2}\s+/.test(trimmed)) {
      const cleanTitle = stripLeadingDecoration(trimmed);
      if (cleanTitle) {
        sectionTitles.push(cleanTitle);
      }
      inFocusSection = cleanTitle.toLowerCase().includes('current focus');
    } else if (trimmed === '---') {
      inFocusSection = false;
    } else if (inFocusSection && trimmed.startsWith('- ')) {
      focusBullets.push(trimmed.slice(2).trim());
    }

    if (trimmed.includes('img.shields.io/badge/')) {
      badgeCount += 1;
    }

    if (trimmed.startsWith('>')) {
      const content = trimmed.replace(/^>\s*/, '').trim();
      if (content.startsWith('—') || content.startsWith('-')) {
        quoteAuthor = content.replace(/^[—-]\s*/, '').replace(/\*/g, '').trim();
      } else if (content.length > 0 && !quoteText) {
        quoteText = content.replace(/\*\*/g, '').replace(/^"|"$/g, '').trim();
      }
    }
  }

  const wordCount = rawMarkdown
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    lineCount: lines.length,
    wordCount,
    sectionTitles,
    badgeCount,
    focusBullets,
    quoteText,
    quoteAuthor,
  };
}
