export type LocaleCode =
  | 'id'
  | 'en'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'ar'
  | 'es'
  | 'fr'
  | 'de'
  | 'ru';

export interface LanguageMeta {
  code: LocaleCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export interface UiLabels {
  nav: {
    intro: string;
    techniques: string;
    benefits: string;
    oils: string;
    faq: string;
    cta: string;
  };
  bottomBar: {
    home: string;
    readArticle: string;
    menu: string;
    language: string;
  };
  sheets: {
    menuTitle: string;
    menuSubtitle: string;
    languageTitle: string;
    languageSubtitle: string;
    close: string;
    readSection: string;
  };
  sectionKickers: {
    intro: string;
    techniques: string;
    benefits: string;
    oils: string;
    comparison: string;
    preparation: string;
    etiquette: string;
    faq: string;
    conclusion: string;
  };
  sectionHeadings: {
    intro: string;
    techniques: string;
    techniquesLead: string;
    benefits: string;
    benefitsLead: string;
    oils: string;
    oilsLead: string;
    comparison: string;
    comparisonLead: string;
    preparation: string;
    etiquette: string;
    etiquetteLead: string;
    faq: string;
    faqLead: string;
    conclusion: string;
  };
  oilCard: {
    slipPrefix: string;
    texture: string;
    aroma: string;
    suitability: string;
    therapistNote: string;
    tabAriaLabel: string;
  };
  comparison: {
    filterAriaLabel: string;
    filters: {
      semua: string;
      relaksasi: string;
      sensorik: string;
      otot: string;
    };
    headers: {
      type: string;
      focus: string;
      pressure: string;
      medium: string;
      duration: string;
      bestFor: string;
    };
  };
  toc: {
    title: string;
    readingTime: string;
    readingTimeUnit: string;
    wordCount: string;
    wordUnit: string;
    cta: string;
  };
  ctaBox: {
    heading: string;
    body: string;
    button: string;
  };
  relatedLabel: string;
  footer: {
    tagline: string;
    sectionsTitle: string;
    serviceTitle: string;
    serviceLink: string;
    copyright: string;
    disclaimer: string;
  };
  ad: {
    label: string;
    title: string;
    body: string;
    cta: string;
    dismiss: string;
    closeAria: string;
  };
  faq: {
    openPrefix: string;
    closePrefix: string;
  };
}

export interface LocalizedArticleContent {
  kicker: string;
  issueLabel: string;
  pageTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  captions: {
    hero: string;
    oil: string;
    ritual: string;
    etiquette: string;
  };
  tocLabels: [string, string, string, string, string, string, string, string];
  introParagraphs: string[];
  pullQuote: { text: string; attribution: string };
  techniques: {
    index: string;
    name: string;
    description: string;
    duration: string;
    focusArea: string;
  }[];
  benefits: {
    index: string;
    title: string;
    mechanism: string;
    detail: string;
  }[];
  oils: {
    id: string;
    shortLabel: string;
    name: string;
    base: string;
    texture: string;
    aroma: string;
    suitability: string;
    slipLevel: string;
    description: string;
    tip: string;
  }[];
  comparisonRows: {
    type: string;
    category: ('relaksasi' | 'otot' | 'sensorik')[];
    focus: string;
    pressure: string;
    medium: string;
    duration: string;
    bestFor: string;
  }[];
  preparationSteps: {
    phase: string;
    stepLabel: string;
    title: string;
    detail: string;
  }[];
  etiquetteRules: {
    index: string;
    title: string;
    detail: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  conclusionParagraphs: string[];
  seoKeywords: string[];
}
