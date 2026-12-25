export const BACKLINK_URL =
  'https://play.google.com/store/apps/details?id=net.gettlife.app';

export const BACKLINK_REL = 'noopener noreferrer';

/**
 * Target keyword phrases that must ALWAYS carry the backlink URL.
 * Ordered longest-first so compound phrases match before shorter substrings.
 */
export const TARGET_PHRASES = [
  'pijat tubuh ke tubuh',
  'body-to-body massage',
  'body to body massage',
  'masaje cuerpo a cuerpo',
  'massage corps à corps',
  'körper-zu-körper-massage',
  'массаж тело к телу',
  'تدليك الجسم بالجسم',
  '身体对身体按摩',
  'ボディ・トゥ・ボディ',
  '바디 투 바디',
  'body-to-body',
  'body to body',
  'massage spa',
] as const;

export interface TextSegment {
  text: string;
  isLink: boolean;
  href?: string;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const NO_BOUNDARY_SET = new Set<string>([
  '身体对身体按摩',
  'ボディ・トゥ・ボディ',
  '바디 투 바디',
]);

let WORD_CHAR_RE: RegExp;
try {
  WORD_CHAR_RE = new RegExp('[\\p{L}\\p{N}]', 'u');
} catch {
  WORD_CHAR_RE = /[A-Za-z0-9\u00C0-\u024F\u0400-\u04FF\u0600-\u06FF]/;
}

function isWordChar(ch: string | undefined): boolean {
  if (!ch) return false;
  return WORD_CHAR_RE.test(ch);
}

const PHRASE_PATTERN = new RegExp(
  TARGET_PHRASES.map(escapeRegex).join('|'),
  'gi',
);

/**
 * Splits plain text into plain and linked segments for every occurrence of
 * target phrases ("body to body", "body-to-body", "massage spa", etc.).
 * Uses JS boundary checks instead of regex lookbehind for full compatibility
 * with older Safari and Android WebView browsers.
 */
export function splitWithBacklinks(
  text: string,
  url: string = BACKLINK_URL,
): TextSegment[] {
  if (!text) return [];

  const segments: TextSegment[] = [];
  let lastIndex = 0;

  PHRASE_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = PHRASE_PATTERN.exec(text)) !== null) {
    const start = match.index;
    const matchedText = match[0];
    const end = start + matchedText.length;

    const needsBoundary = !NO_BOUNDARY_SET.has(matchedText.toLowerCase());
    if (needsBoundary && (isWordChar(text[start - 1]) || isWordChar(text[end]))) {
      PHRASE_PATTERN.lastIndex = start + 1;
      continue;
    }

    if (start > lastIndex) {
      segments.push({
        text: text.slice(lastIndex, start),
        isLink: false,
      });
    }

    segments.push({
      text: matchedText,
      isLink: true,
      href: url,
    });

    lastIndex = end;
  }

  if (lastIndex < text.length) {
    segments.push({
      text: text.slice(lastIndex),
      isLink: false,
    });
  }

  return segments;
}

const CJK_CHAR_PATTERN = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g;

export function countWordsInText(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const cjkMatches = trimmed.match(CJK_CHAR_PATTERN);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;
  const withoutCjk = trimmed.replace(CJK_CHAR_PATTERN, ' ').trim();
  const spaceWordCount = withoutCjk ? withoutCjk.split(/\s+/).length : 0;
  return spaceWordCount + Math.round(cjkCount * 0.6);
}

export function computeReadingTimeMinutes(
  wordCount: number,
  wordsPerMinute: number = 190,
): number {
  if (wordCount <= 0) return 1;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export interface ExportableArticle {
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  category: string;
  introParagraphs: string[];
  pullQuote: { text: string; attribution: string };
  techniques: { index: string; name: string; description: string; duration: string }[];
  benefits: { index: string; title: string; detail: string }[];
  oils: { name: string; base: string; texture: string; aroma: string; suitability: string; description: string }[];
  comparisonRows: {
    type: string;
    focus: string;
    pressure: string;
    medium: string;
    duration: string;
    bestFor: string;
  }[];
  preparationSteps: { phase: string; title: string; detail: string }[];
  etiquetteRules: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  conclusionParagraphs: string[];
}

export function getArticleStats(article: ExportableArticle): {
  wordCount: number;
  readingTimeMinutes: number;
} {
  const chunks: string[] = [
    article.title,
    article.subtitle,
    ...article.introParagraphs,
    article.pullQuote.text,
    ...article.techniques.flatMap((t) => [t.name, t.description]),
    ...article.benefits.flatMap((b) => [b.title, b.detail]),
    ...article.oils.flatMap((o) => [o.name, o.description, o.suitability]),
    ...article.comparisonRows.flatMap((r) => [r.type, r.focus, r.medium, r.bestFor]),
    ...article.preparationSteps.flatMap((p) => [p.title, p.detail]),
    ...article.etiquetteRules.flatMap((e) => [e.title, e.detail]),
    ...article.faqs.flatMap((f) => [f.question, f.answer]),
    ...article.conclusionParagraphs,
  ];

  const wordCount = countWordsInText(chunks.join(' '));
  return {
    wordCount,
    readingTimeMinutes: computeReadingTimeMinutes(wordCount),
  };
}
