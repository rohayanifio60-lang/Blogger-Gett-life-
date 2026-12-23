import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Check, ChevronRight, Globe } from 'lucide-react';
import { ARTICLE_DATA, type TocItem } from './data/articleContent';
import {
  SUPPORTED_LANGUAGES,
  getLanguageMeta,
  getLocalizedArticle,
  getUiLabels,
  type LocaleCode,
} from './data/locales';
import {
  BACKLINK_REL,
  BACKLINK_URL,
  getArticleStats,
} from './utils/seoLinker';
import { SiteHeader } from './components/SiteHeader';
import { TableOfContents } from './components/TableOfContents';
import { EditorialImage } from './components/EditorialImage';
import { LinkedText } from './components/LinkedText';
import { OilGuideSection } from './components/OilGuideSection';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqAccordion } from './components/FaqAccordion';
import { SiteFooter } from './components/SiteFooter';
import { SponsorAdPopup } from './components/SponsorAdPopup';
import { BottomNavBar } from './components/BottomNavBar';
import { BottomSheet } from './components/BottomSheet';
import { ScrollArrowControls } from './components/ScrollArrowControls';

const LOCALE_STORAGE_KEY = 'svara_locale';

function readInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((lang) => lang.code === saved)) {
      return saved as LocaleCode;
    }
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'id';
}

export default function App() {
  const [locale, setLocale] = useState<LocaleCode>(readInitialLocale);
  const [openSheet, setOpenSheet] = useState<'none' | 'menu' | 'language'>('none');
  const [activeSection, setActiveSection] = useState<string>(
    ARTICLE_DATA.toc[0].id,
  );
  const [navTab, setNavTab] = useState<'home' | 'read'>('home');
  const [adVisible, setAdVisible] = useState(false);

  const currentLang = useMemo(() => getLanguageMeta(locale), [locale]);
  const article = useMemo(() => getLocalizedArticle(locale), [locale]);
  const ui = useMemo(() => getUiLabels(locale), [locale]);

  const tocItems: TocItem[] = useMemo(
    () =>
      ARTICLE_DATA.toc.map((item, idx) => ({
        id: item.id,
        index: item.index,
        label: article.tocLabels[idx] ?? item.label,
      })),
    [article.tocLabels],
  );

  const heroImage = useMemo(
    () => ({ ...ARTICLE_DATA.heroImage, caption: article.captions.hero }),
    [article.captions.hero],
  );
  const oilImage = useMemo(
    () => ({ ...ARTICLE_DATA.oilImage, caption: article.captions.oil }),
    [article.captions.oil],
  );
  const ritualImage = useMemo(
    () => ({ ...ARTICLE_DATA.ritualImage, caption: article.captions.ritual }),
    [article.captions.ritual],
  );
  const etiquetteImage = useMemo(
    () => ({ ...ARTICLE_DATA.etiquetteImage, caption: article.captions.etiquette }),
    [article.captions.etiquette],
  );

  const stats = useMemo(
    () =>
      getArticleStats({
        title: article.title,
        subtitle: article.subtitle,
        author: article.author,
        authorRole: article.authorRole,
        publishedDate: article.publishedDate,
        category: article.kicker,
        introParagraphs: article.introParagraphs,
        pullQuote: article.pullQuote,
        techniques: article.techniques,
        benefits: article.benefits,
        oils: article.oils,
        comparisonRows: article.comparisonRows,
        preparationSteps: article.preparationSteps,
        etiquetteRules: article.etiquetteRules,
        faqs: article.faqs,
        conclusionParagraphs: article.conclusionParagraphs,
      }),
    [article],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = currentLang.dir;
    document.title = article.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', article.metaDescription);
    }
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, currentLang.dir, article.pageTitle, article.metaDescription]);

  useEffect(() => {
    const sectionElements = ARTICLE_DATA.toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setNavTab(window.scrollY > 280 ? 'read' : 'home');
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGoHome = useCallback(() => {
    setOpenSheet('none');
    setNavTab('home');
    document.getElementById('beranda')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleReadArticle = useCallback(() => {
    setOpenSheet('none');
    setNavTab('read');
    document.getElementById('mengenal')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSelectLanguage = useCallback((code: LocaleCode) => {
    setLocale(code);
    setOpenSheet('none');
  }, []);

  const handleSelectChapter = useCallback((id: string) => {
    setOpenSheet('none');
    setActiveSection(id);
    setNavTab('read');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const activeBottomTab = openSheet !== 'none' ? openSheet : navTab;

  return (
    <div id="beranda" className="min-h-screen bg-paper text-ink">
      <SiteHeader labels={ui.nav} />

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Lead Header */}
        <article
          lang={locale}
          dir={currentLang.dir}
          itemScope
          itemType="https://schema.org/Article"
        >
          <header className="pt-10 pb-8 sm:pt-14 sm:pb-10">
            <p className="font-sans text-xs font-medium text-muted">
              <span>{article.kicker}</span>
              <span aria-hidden="true"> · </span>
              <span>{article.issueLabel}</span>
            </p>

            <h1
              itemProp="headline"
              className="mt-4 max-w-4xl font-display text-[clamp(2.1rem,4.4vw,3.55rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]"
            >
              <LinkedText
                text={article.title}
                linkClassName="text-forest underline decoration-forest/22 underline-offset-[6px] decoration-[1px] transition-colors hover:text-forest-hover hover:decoration-forest"
              />
            </h1>

            <p
              itemProp="description"
              className="mt-5 max-w-3xl font-serif text-lg leading-[1.68] text-muted sm:text-[1.2rem]"
            >
              <LinkedText text={article.subtitle} />
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReadArticle}
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-md bg-forest px-4 py-2 font-sans text-xs font-semibold text-white transition-colors hover:bg-forest-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap shrink-0"
              >
                <span>{ui.bottomBar.readArticle}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => setOpenSheet('language')}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-parchment bg-white/75 px-3.5 py-2 font-sans text-xs font-medium text-ink transition-colors hover:border-forest/40 hover:text-forest cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap shrink-0"
              >
                <Globe className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                <span>{currentLang.nativeName}</span>
              </button>
            </div>

            {/* Unboxed Editorial Byline Strip */}
            <div className="mt-6 border-t border-parchment pt-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-xs text-muted">
                <span className="font-semibold text-ink" itemProp="author">
                  {article.author}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.authorRole}</span>
                <span aria-hidden="true">·</span>
                <time dateTime="2026-12-23">{article.publishedDate}</time>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {stats.readingTimeMinutes} {ui.toc.readingTimeUnit}
                </span>
              </div>
            </div>
          </header>

          {/* Hero Photography */}
          <div className="mb-12 sm:mb-16">
            <EditorialImage
              asset={heroImage}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>

          {/* Asymmetric 2-Column Reading Canvas (Main Prose + Margin TOC) */}
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 space-y-14 lg:col-span-8">
              {/* Chapter 01: Introduction */}
              <section id="mengenal" className="scroll-mt-24">
                <p className="font-sans text-xs font-medium text-muted">
                  {ui.sectionKickers.intro}
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
                  <LinkedText text={ui.sectionHeadings.intro} />
                </h2>

                <div className="mt-6 space-y-5">
                  {article.introParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`article-prose ${index === 0 ? 'article-drop-cap' : ''}`}
                    >
                      <LinkedText text={paragraph} />
                    </p>
                  ))}
                </div>

                {/* Editorial Pull Quote (Top & bottom hairlines, zero thick left bar) */}
                <blockquote className="my-10 border-y border-parchment py-8 text-center">
                  <p className="mx-auto max-w-2xl font-display text-xl italic font-normal leading-[1.52] text-ink sm:text-[1.55rem] [text-wrap:balance]">
                    &ldquo;
                    <LinkedText text={article.pullQuote.text} />
                    &rdquo;
                  </p>
                  <footer className="mt-4 font-sans text-xs text-muted">
                    — {article.pullQuote.attribution}
                  </footer>
                </blockquote>
              </section>

              {/* Chapter 02: Techniques */}
              <section
                id="teknik"
                className="scroll-mt-24 border-t border-parchment pt-14"
              >
                <p className="font-sans text-xs font-medium text-muted">
                  {ui.sectionKickers.techniques}
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
                  <LinkedText text={ui.sectionHeadings.techniques} />
                </h2>
                <p className="article-prose mt-4">
                  <LinkedText text={ui.sectionHeadings.techniquesLead} />
                </p>

                <ol className="mt-8 divide-y divide-parchment border-y border-parchment">
                  {article.techniques.map((technique) => (
                    <li key={technique.index} className="py-7">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="font-display text-xl font-medium text-ink">
                          <span className="me-2 font-sans text-sm font-medium text-forest tabular-nums">
                            {technique.index}.
                          </span>{' '}
                          <LinkedText text={technique.name} />
                        </h3>
                        <span className="font-sans text-xs text-muted tabular-nums whitespace-nowrap shrink-0">
                          {technique.duration}
                          <span aria-hidden="true"> · </span>
                          {technique.focusArea}
                        </span>
                      </div>
                      <p className="article-prose mt-3 text-[1rem]">
                        <LinkedText text={technique.description} />
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Chapter 03: Benefits */}
              <section
                id="manfaat"
                className="scroll-mt-24 border-t border-parchment pt-14"
              >
                <p className="font-sans text-xs font-medium text-muted">
                  {ui.sectionKickers.benefits}
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
                  <LinkedText text={ui.sectionHeadings.benefits} />
                </h2>
                <p className="article-prose mt-4">
                  <LinkedText text={ui.sectionHeadings.benefitsLead} />
                </p>

                <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                  {article.benefits.map((benefit) => (
                    <div
                      key={benefit.index}
                      className="flex flex-col border-t border-parchment pt-5"
                    >
                      <p className="font-sans text-xs text-muted tabular-nums">
                        {benefit.index}
                        <span aria-hidden="true"> · </span>
                        {benefit.mechanism}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-medium leading-snug text-ink">
                        <LinkedText text={benefit.title} />
                      </h3>
                      <p className="mt-2.5 font-serif text-[0.98rem] leading-[1.74] text-ink/90">
                        <LinkedText text={benefit.detail} />
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chapter 04: Interactive Oil Guide */}
              <OilGuideSection
                oils={article.oils}
                image={oilImage}
                kicker={ui.sectionKickers.oils}
                heading={ui.sectionHeadings.oils}
                lead={ui.sectionHeadings.oilsLead}
                labels={ui.oilCard}
              />

              {/* Chapter 05: Filterable Comparison Table */}
              <ComparisonSection
                rows={article.comparisonRows}
                kicker={ui.sectionKickers.comparison}
                heading={ui.sectionHeadings.comparison}
                lead={ui.sectionHeadings.comparisonLead}
                labels={ui.comparison}
              />

              {/* Chapter 06: Preparation & Aftercare */}
              <section
                id="persiapan"
                className="scroll-mt-24 border-t border-parchment pt-14"
              >
                <p className="font-sans text-xs font-medium text-muted">
                  {ui.sectionKickers.preparation}
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
                  <LinkedText text={ui.sectionHeadings.preparation} />
                </h2>

                <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
                  <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
                    {article.preparationSteps.map((step) => (
                      <div
                        key={step.title}
                        className="border-t border-parchment pt-4 first:border-t-0 first:pt-0"
                      >
                        <p className="font-sans text-xs text-forest tabular-nums">
                          {step.stepLabel}
                          <span aria-hidden="true"> · </span>
                          {step.phase}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-medium text-ink">
                          <LinkedText text={step.title} />
                        </h3>
                        <p className="mt-2 font-serif text-[0.96rem] leading-[1.72] text-ink/90">
                          <LinkedText text={step.detail} />
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-6">
                    <EditorialImage
                      asset={ritualImage}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                </div>
              </section>

              {/* Chapter 07: Ethics & Safety */}
              <section
                id="etika-keamanan"
                className="scroll-mt-24 border-t border-parchment pt-14"
              >
                <p className="font-sans text-xs font-medium text-muted">
                  {ui.sectionKickers.etiquette}
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
                  <LinkedText text={ui.sectionHeadings.etiquette} />
                </h2>
                <p className="article-prose mt-4">
                  <LinkedText text={ui.sectionHeadings.etiquetteLead} />
                </p>

                <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
                  <div className="lg:col-span-5">
                    <EditorialImage
                      asset={etiquetteImage}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>

                  <ul className="space-y-6 lg:col-span-7">
                    {article.etiquetteRules.map((rule) => (
                      <li
                        key={rule.index}
                        className="border-t border-parchment pt-4 first:border-t-0 first:pt-0"
                      >
                        <h3 className="font-display text-lg font-medium text-ink">
                          <span className="me-2 font-sans text-xs font-medium text-forest tabular-nums">
                            {rule.index}.
                          </span>{' '}
                          <LinkedText text={rule.title} />
                        </h3>
                        <p className="mt-1.5 font-serif text-[0.96rem] leading-[1.72] text-ink/90">
                          <LinkedText text={rule.detail} />
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Chapter 08: FAQ */}
              <FaqAccordion
                faqs={article.faqs}
                kicker={ui.sectionKickers.faq}
                heading={ui.sectionHeadings.faq}
                lead={ui.sectionHeadings.faqLead}
                labels={ui.faq}
              />

              {/* Conclusion & Single Clear Primary CTA */}
              <section className="border-t border-parchment pt-14">
                <p className="font-sans text-xs font-medium text-muted">
                  {ui.sectionKickers.conclusion}
                </p>
                <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
                  <LinkedText text={ui.sectionHeadings.conclusion} />
                </h2>

                <div className="mt-5 space-y-4">
                  {article.conclusionParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="article-prose">
                      <LinkedText text={paragraph} />
                    </p>
                  ))}
                </div>

                {/* Quiet Final Action Surface */}
                <div className="mt-10 rounded-md bg-limestone/80 p-7 sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-lg">
                      <h3 className="font-display text-2xl font-medium text-ink">
                        <LinkedText text={ui.ctaBox.heading} />
                      </h3>
                      <p className="mt-2 font-serif text-sm leading-relaxed text-muted">
                        <LinkedText text={ui.ctaBox.body} />
                      </p>
                    </div>
                    <a
                      href={BACKLINK_URL}
                      target="_blank"
                      rel={BACKLINK_REL}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-forest px-5 py-2.5 font-sans text-sm font-semibold text-white transition-colors duration-150 hover:bg-forest-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap shrink-0"
                    >
                      <span>{ui.ctaBox.button}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Plain Unboxed Keyword Topic Reference (Zero Pills!) */}
                <div className="mt-10 flex flex-col gap-4 border-t border-parchment pt-5 sm:flex-row sm:items-start sm:justify-between">
                  <p className="font-sans text-xs leading-relaxed text-muted">
                    <span className="font-semibold text-ink">{ui.relatedLabel}</span>{' '}
                    {article.seoKeywords.map((keyword, idx) => (
                      <span key={keyword}>
                        <LinkedText
                          text={keyword}
                          linkClassName="text-forest underline decoration-forest/30 underline-offset-2 hover:text-forest-hover hover:decoration-forest"
                        />
                        {idx < article.seoKeywords.length - 1 && (
                          <span aria-hidden="true"> · </span>
                        )}
                      </span>
                    ))}
                  </p>

                  <button
                    type="button"
                    onClick={handleGoHome}
                    className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-parchment bg-white/80 px-3 py-1.5 font-sans text-xs font-medium text-ink transition-colors hover:border-forest/45 hover:text-forest cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap shrink-0 self-start"
                  >
                    <ArrowUp
                      className="h-3.5 w-3.5 text-forest transition-transform duration-150 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>{ui.bottomBar.home}</span>
                  </button>
                </div>
              </section>
            </div>

            {/* Right Asymmetric Margin Rail (TOC & Stats) */}
            <div className="hidden lg:block lg:col-span-4">
              <TableOfContents
                items={tocItems}
                activeId={activeSection}
                wordCount={stats.wordCount}
                readingTimeMinutes={stats.readingTimeMinutes}
                labels={ui.toc}
              />
            </div>
          </div>
        </article>
      </main>

      <SiteFooter
        labels={ui.footer}
        navLabels={ui.nav}
        sectionLabels={article.tocLabels}
      />

      <SponsorAdPopup
        labels={ui.ad}
        delayMs={2200}
        onVisibilityChange={setAdVisible}
      />

      <ScrollArrowControls
        isScrolled={navTab === 'read'}
        hideOnMobile={adVisible || openSheet !== 'none'}
        readLabel={ui.bottomBar.readArticle}
        homeLabel={ui.bottomBar.home}
        onReadArticle={handleReadArticle}
        onGoHome={handleGoHome}
      />

      <BottomNavBar
        labels={ui.bottomBar}
        currentLang={currentLang}
        activeTab={activeBottomTab}
        onGoHome={handleGoHome}
        onReadArticle={handleReadArticle}
        onOpenMenu={() =>
          setOpenSheet((prev) => (prev === 'menu' ? 'none' : 'menu'))
        }
        onOpenLanguage={() =>
          setOpenSheet((prev) => (prev === 'language' ? 'none' : 'language'))
        }
      />

      {/* Android-style Menu Bottom Sheet */}
      <BottomSheet
        open={openSheet === 'menu'}
        onClose={() => setOpenSheet('none')}
        title={ui.sheets.menuTitle}
        subtitle={ui.sheets.menuSubtitle}
        closeLabel={ui.sheets.close}
      >
        <ul className="divide-y divide-parchment/70">
          {tocItems.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelectChapter(item.id)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-3 py-2.5 text-start font-sans text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'font-semibold text-forest'
                      : 'text-ink hover:text-forest'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="w-6 text-xs text-muted tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-muted shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 border-t border-parchment pt-4">
          <a
            href={BACKLINK_URL}
            target="_blank"
            rel={BACKLINK_REL}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-forest px-4 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-forest-hover"
          >
            <span>{ui.ctaBox.button}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </BottomSheet>

      {/* Android-style 10-Language Picker Bottom Sheet */}
      <BottomSheet
        open={openSheet === 'language'}
        onClose={() => setOpenSheet('none')}
        title={ui.sheets.languageTitle}
        subtitle={ui.sheets.languageSubtitle}
        closeLabel={ui.sheets.close}
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === locale;
            return (
              <button
                key={lang.code}
                type="button"
                lang={lang.code}
                dir={lang.dir}
                aria-pressed={isSelected}
                onClick={() => handleSelectLanguage(lang.code)}
                className={`flex min-h-[52px] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-start transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  isSelected
                    ? 'border-forest bg-forest-soft/75 text-forest'
                    : 'border-parchment bg-white/60 text-ink hover:border-forest/40 hover:bg-limestone/60'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-sans text-sm font-semibold leading-tight">
                    {lang.nativeName}
                  </p>
                  <p className="mt-0.5 font-sans text-[11px] text-muted">
                    {lang.englishName} · {lang.shortLabel}
                  </p>
                </div>
                {isSelected && (
                  <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
