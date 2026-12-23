import { ARTICLE_DATA } from '../articleContent';
import type { LocaleCode, LocalizedArticleContent, UiLabels } from './types';
import { SUPPORTED_LANGUAGES, UI_LABELS } from './uiAndMeta';
import { AR_ARTICLE, EN_ARTICLE, JA_ARTICLE, KO_ARTICLE, ZH_ARTICLE } from './articlesA';
import { DE_ARTICLE, ES_ARTICLE, FR_ARTICLE, RU_ARTICLE } from './articlesB';

const ID_ARTICLE: LocalizedArticleContent = {
  kicker: ARTICLE_DATA.kicker,
  issueLabel: ARTICLE_DATA.issueLabel,
  pageTitle: 'Body to Body Massage – Teknik & Manfaat Massage Spa',
  metaDescription:
    'Pelajari teknik pijat tubuh ke tubuh (body to body), manfaat relaksasi saraf, panduan minyak alami, hingga etika memilih massage spa profesional.',
  title: ARTICLE_DATA.title,
  subtitle: ARTICLE_DATA.subtitle,
  author: ARTICLE_DATA.author,
  authorRole: ARTICLE_DATA.authorRole,
  publishedDate: ARTICLE_DATA.publishedDate,
  captions: {
    hero: ARTICLE_DATA.heroImage.caption,
    oil: ARTICLE_DATA.oilImage.caption,
    ritual: ARTICLE_DATA.ritualImage.caption,
    etiquette: ARTICLE_DATA.etiquetteImage.caption,
  },
  tocLabels: [
    ARTICLE_DATA.toc[0].label,
    ARTICLE_DATA.toc[1].label,
    ARTICLE_DATA.toc[2].label,
    ARTICLE_DATA.toc[3].label,
    ARTICLE_DATA.toc[4].label,
    ARTICLE_DATA.toc[5].label,
    ARTICLE_DATA.toc[6].label,
    ARTICLE_DATA.toc[7].label,
  ],
  introParagraphs: ARTICLE_DATA.introParagraphs,
  pullQuote: ARTICLE_DATA.pullQuote,
  techniques: ARTICLE_DATA.techniques,
  benefits: ARTICLE_DATA.benefits,
  oils: ARTICLE_DATA.oils.map((oil) => ({
    ...oil,
    shortLabel: oil.name
      .replace('Minyak ', '')
      .replace(' Organik', '')
      .replace(' Rumput Laut Alami', '')
      .replace(' Fraksinasi', '')
      .replace(' Manis', ''),
  })),
  comparisonRows: ARTICLE_DATA.comparisonRows,
  preparationSteps: ARTICLE_DATA.preparationSteps.map((step, index) => ({
    ...step,
    stepLabel: `Langkah 0${index + 1}`,
  })),
  etiquetteRules: ARTICLE_DATA.etiquetteRules,
  faqs: ARTICLE_DATA.faqs,
  conclusionParagraphs: ARTICLE_DATA.conclusionParagraphs,
  seoKeywords: ARTICLE_DATA.seoKeywords,
};

export const ARTICLES_BY_LOCALE: Record<LocaleCode, LocalizedArticleContent> = {
  id: ID_ARTICLE,
  en: EN_ARTICLE,
  zh: ZH_ARTICLE,
  ja: JA_ARTICLE,
  ko: KO_ARTICLE,
  ar: AR_ARTICLE,
  es: ES_ARTICLE,
  fr: FR_ARTICLE,
  de: DE_ARTICLE,
  ru: RU_ARTICLE,
};

export function getLocalizedArticle(code: LocaleCode): LocalizedArticleContent {
  return ARTICLES_BY_LOCALE[code] ?? ID_ARTICLE;
}

export function getUiLabels(code: LocaleCode): UiLabels {
  return UI_LABELS[code] ?? UI_LABELS.id;
}

export function getLanguageMeta(code: LocaleCode) {
  return (
    SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ??
    SUPPORTED_LANGUAGES[0]
  );
}

export { SUPPORTED_LANGUAGES };
export type { LocaleCode, LocalizedArticleContent, UiLabels };
