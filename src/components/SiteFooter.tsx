import { ArrowUpRight } from 'lucide-react';
import { BACKLINK_REL, BACKLINK_URL } from '../utils/seoLinker';
import type { UiLabels } from '../data/locales/types';

interface SiteFooterProps {
  labels: UiLabels['footer'];
  navLabels: UiLabels['nav'];
  sectionLabels: [string, string, string, string, string, string, string, string];
}

export function SiteFooter({
  labels,
  navLabels,
  sectionLabels,
}: SiteFooterProps) {
  return (
    <footer className="mt-20 border-t border-parchment bg-limestone/45">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-24 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold text-ink">
              Svara Wellness
            </p>
            <p className="mt-3 max-w-sm font-serif text-sm leading-relaxed text-muted">
              {labels.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-sans text-xs font-semibold text-ink">
              {labels.sectionsTitle}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 font-sans text-xs text-muted">
              <li>
                <a href="#mengenal" className="hover:text-ink hover:underline underline-offset-4">
                  {navLabels.intro}
                </a>
              </li>
              <li>
                <a href="#teknik" className="hover:text-ink hover:underline underline-offset-4">
                  {navLabels.techniques}
                </a>
              </li>
              <li>
                <a href="#manfaat" className="hover:text-ink hover:underline underline-offset-4">
                  {navLabels.benefits}
                </a>
              </li>
              <li>
                <a href="#media-pijat" className="hover:text-ink hover:underline underline-offset-4">
                  {navLabels.oils}
                </a>
              </li>
              <li>
                <a href="#persiapan" className="hover:text-ink hover:underline underline-offset-4">
                  {sectionLabels[5]}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ink hover:underline underline-offset-4">
                  {navLabels.faq}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-xs font-semibold text-ink">
              {labels.serviceTitle}
            </p>
            <div className="mt-3 flex flex-col items-start gap-2.5 font-sans text-xs">
              <a
                href={BACKLINK_URL}
                target="_blank"
                rel={BACKLINK_REL}
                className="inline-flex items-center gap-1 font-medium text-forest underline decoration-forest/35 underline-offset-4 hover:text-forest-hover hover:decoration-forest"
              >
                <span>{labels.serviceLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-parchment pt-6 font-sans text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{labels.copyright}</p>
          <p>{labels.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
