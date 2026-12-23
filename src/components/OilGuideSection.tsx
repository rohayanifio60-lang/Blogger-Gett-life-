import { useState } from 'react';
import type { ArticleImageAsset } from '../data/articleContent';
import type { LocalizedArticleContent, UiLabels } from '../data/locales/types';
import { EditorialImage } from './EditorialImage';
import { LinkedText } from './LinkedText';

interface OilGuideSectionProps {
  oils: LocalizedArticleContent['oils'];
  image: ArticleImageAsset;
  kicker: string;
  heading: string;
  lead: string;
  labels: UiLabels['oilCard'];
}

export function OilGuideSection({
  oils,
  image,
  kicker,
  heading,
  lead,
  labels,
}: OilGuideSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(oils[0]?.id ?? '');
  const selected = oils.find((oil) => oil.id === selectedId) ?? oils[0];

  if (!selected) return null;

  return (
    <section id="media-pijat" className="scroll-mt-24 border-t border-parchment pt-14">
      <p className="font-sans text-xs font-medium text-muted">
        {kicker}
      </p>
      <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
        <LinkedText text={heading} />
      </h2>
      <p className="article-prose mt-4">
        <LinkedText text={lead} />
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6">
          <EditorialImage asset={image} aspectClass="aspect-[4/3]" />
        </div>

        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            {/* Segmented Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label={labels.tabAriaLabel}
              className="flex flex-wrap gap-1 rounded-md bg-limestone p-1"
            >
              {oils.map((oil) => {
                const isActive = oil.id === selected.id;
                return (
                  <button
                    key={oil.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(oil.id)}
                    className={`rounded px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      isActive
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {oil.shortLabel}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="mt-6">
              <h3 className="font-display text-2xl font-medium text-ink">
                <LinkedText text={selected.name} />
              </h3>
              <p className="mt-1 font-sans text-xs text-muted">
                {selected.base}
                <span aria-hidden="true"> · </span>
                {labels.slipPrefix}: {selected.slipLevel}
              </p>

              <p className="mt-4 font-serif text-[1rem] leading-[1.78] text-ink/90">
                <LinkedText text={selected.description} />
              </p>

              <dl className="mt-6 divide-y divide-parchment border-y border-parchment font-sans text-sm">
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="text-xs font-medium text-muted">{labels.texture}</dt>
                  <dd className="col-span-2 text-xs leading-relaxed text-ink">
                    {selected.texture}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="text-xs font-medium text-muted">{labels.aroma}</dt>
                  <dd className="col-span-2 text-xs leading-relaxed text-ink">
                    {selected.aroma}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="text-xs font-medium text-muted">{labels.suitability}</dt>
                  <dd className="col-span-2 text-xs leading-relaxed text-ink">
                    <LinkedText text={selected.suitability} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <p className="mt-5 font-sans text-xs leading-relaxed text-muted">
            <span className="font-semibold text-forest">{labels.therapistNote}</span>{' '}
            {selected.tip}
          </p>
        </div>
      </div>
    </section>
  );
}
