import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LinkedText } from './LinkedText';
import type { UiLabels } from '../data/locales/types';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
  kicker: string;
  heading: string;
  lead: string;
  labels: UiLabels['faq'];
}

export function FaqAccordion({
  faqs,
  kicker,
  heading,
  lead,
  labels,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-parchment pt-14">
      <p className="font-sans text-xs font-medium text-muted">
        {kicker}
      </p>
      <h2 className="mt-2.5 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem] [text-wrap:balance]">
        <LinkedText text={heading} />
      </h2>
      <p className="article-prose mt-4">
        <LinkedText text={lead} />
      </p>

      <div className="mt-8 divide-y divide-parchment border-y border-parchment">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-btn-${index}`;

          return (
            <div key={faq.question}>
              <div className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5">
                <h3 className="flex-1 font-display text-lg font-medium leading-snug text-ink">
                  <LinkedText
                    text={faq.question}
                    linkClassName="text-forest underline decoration-forest/30 underline-offset-3 hover:text-forest-hover hover:decoration-forest"
                  />
                </h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={
                    isOpen
                      ? `${labels.closePrefix}: ${faq.question}`
                      : `${labels.openPrefix}: ${faq.question}`
                  }
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-limestone hover:text-forest cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-forest' : ''
                    }`}
                  />
                </button>
              </div>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-6 pe-8"
                >
                  <p className="article-prose text-[1rem]">
                    <LinkedText text={faq.answer} />
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
