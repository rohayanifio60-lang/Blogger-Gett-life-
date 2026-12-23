import { ArrowUpRight } from 'lucide-react';
import type { TocItem } from '../data/articleContent';
import type { UiLabels } from '../data/locales/types';
import { BACKLINK_REL, BACKLINK_URL } from '../utils/seoLinker';

interface TableOfContentsProps {
  items: TocItem[];
  activeId: string;
  wordCount: number;
  readingTimeMinutes: number;
  labels: UiLabels['toc'];
}

export function TableOfContents({
  items,
  activeId,
  wordCount,
  readingTimeMinutes,
  labels,
}: TableOfContentsProps) {
  return (
    <aside
      aria-label={labels.title}
      className="lg:sticky lg:top-24 lg:self-start"
    >
      <div className="border-t border-parchment pt-5">
        <p className="font-sans text-xs font-semibold text-ink">
          {labels.title}
        </p>
        <nav aria-label={labels.title} className="mt-4">
          <ol className="space-y-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-baseline gap-3 py-1.5 font-sans text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      isActive
                        ? 'font-semibold text-forest'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span className="tabular-nums text-xs text-muted/80 shrink-0">
                      {item.index}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      {/* Quiet Editorial Summary */}
      <div className="mt-8 border-t border-parchment pt-5">
        <dl className="space-y-2.5 font-sans text-xs">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted">{labels.readingTime}</dt>
            <dd className="font-medium text-ink tabular-nums">
              {readingTimeMinutes} {labels.readingTimeUnit}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted">{labels.wordCount}</dt>
            <dd className="font-medium text-ink tabular-nums">
              {wordCount.toLocaleString()} {labels.wordUnit}
            </dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-parchment/70 pt-5">
          <a
            href={BACKLINK_URL}
            target="_blank"
            rel={BACKLINK_REL}
            className="inline-flex min-h-[40px] w-full items-center justify-between rounded-md bg-forest px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-forest-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <span>{labels.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
