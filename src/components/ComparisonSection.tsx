import { useState } from 'react';
import type { MassageCategory } from '../data/articleContent';
import type { LocalizedArticleContent, UiLabels } from '../data/locales/types';
import { LinkedText } from './LinkedText';

interface ComparisonSectionProps {
  rows: LocalizedArticleContent['comparisonRows'];
  kicker: string;
  heading: string;
  lead: string;
  labels: UiLabels['comparison'];
}

export function ComparisonSection({
  rows,
  kicker,
  heading,
  lead,
  labels,
}: ComparisonSectionProps) {
  const [filter, setFilter] = useState<MassageCategory>('semua');

  const filterOptions: { value: MassageCategory; label: string }[] = [
    { value: 'semua', label: labels.filters.semua },
    { value: 'relaksasi', label: labels.filters.relaksasi },
    { value: 'sensorik', label: labels.filters.sensorik },
    { value: 'otot', label: labels.filters.otot },
  ];

  const visibleRows =
    filter === 'semua'
      ? rows
      : rows.filter((row) => row.category.includes(filter));

  return (
    <section id="perbandingan" className="scroll-mt-24 border-t border-parchment pt-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-xs font-medium text-muted">
            {kicker}
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
            <LinkedText text={heading} />
          </h2>
        </div>

        <div
          role="group"
          aria-label={labels.filterAriaLabel}
          className="flex flex-wrap items-center gap-1 rounded-md bg-limestone p-1 self-start sm:self-auto"
        >
          {filterOptions.map((option) => {
            const isActive = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option.value)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  isActive
                    ? 'bg-white text-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="article-prose mt-4">
        <LinkedText text={lead} />
      </p>

      <div className="mt-8 overflow-x-auto border-y border-parchment">
        <table className="w-full min-w-[680px] border-collapse text-start font-sans text-sm">
          <thead>
            <tr className="border-b border-parchment text-xs font-semibold text-muted">
              <th scope="col" className="py-3.5 pe-5">{labels.headers.type}</th>
              <th scope="col" className="py-3.5 px-4">{labels.headers.focus}</th>
              <th scope="col" className="py-3.5 px-4">{labels.headers.pressure}</th>
              <th scope="col" className="py-3.5 px-4">{labels.headers.medium}</th>
              <th scope="col" className="py-3.5 px-4">{labels.headers.duration}</th>
              <th scope="col" className="py-3.5 ps-4">{labels.headers.bestFor}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-parchment/70">
            {visibleRows.map((row) => (
              <tr
                key={row.type}
                className="transition-colors duration-150 hover:bg-limestone/45"
              >
                <td className="py-4 pe-5 font-medium text-ink align-top">
                  <LinkedText text={row.type} />
                </td>
                <td className="py-4 px-4 text-xs leading-relaxed text-ink/85 align-top">
                  <LinkedText text={row.focus} />
                </td>
                <td className="py-4 px-4 text-xs text-muted whitespace-nowrap align-top">
                  {row.pressure}
                </td>
                <td className="py-4 px-4 text-xs leading-relaxed text-muted align-top">
                  <LinkedText text={row.medium} />
                </td>
                <td className="py-4 px-4 text-xs text-ink tabular-nums whitespace-nowrap align-top">
                  {row.duration}
                </td>
                <td className="py-4 ps-4 text-xs leading-relaxed text-ink/85 align-top">
                  <LinkedText text={row.bestFor} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
