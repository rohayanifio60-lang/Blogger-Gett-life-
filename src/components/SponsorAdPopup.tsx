import { useEffect, useState } from 'react';
import { ArrowUpRight, Leaf, X } from 'lucide-react';
import { BACKLINK_REL, BACKLINK_URL } from '../utils/seoLinker';
import { ARTICLE_DATA } from '../data/articleContent';
import type { UiLabels } from '../data/locales/types';

interface SponsorAdPopupProps {
  labels: UiLabels['ad'];
  /** Delay in milliseconds before showing the sponsor ad card. */
  delayMs?: number;
  /** Controlled override when manually reopened from elsewhere in the UI. */
  forceOpen?: boolean;
  onForceOpenConsumed?: () => void;
  onVisibilityChange?: (visible: boolean) => void;
}

export function SponsorAdPopup({
  labels,
  delayMs = 2200,
  forceOpen = false,
  onForceOpenConsumed,
  onVisibilityChange,
}: SponsorAdPopupProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    onVisibilityChange?.(visible);
  }, [visible, onVisibilityChange]);

  useEffect(() => {
    if (forceOpen) {
      setDismissed(false);
      setVisible(true);
      onForceOpenConsumed?.();
    }
  }, [forceOpen, onForceOpenConsumed]);

  useEffect(() => {
    if (dismissed || visible) return;

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, delayMs);

    const handleScroll = () => {
      if (window.scrollY > 240) {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [delayMs, dismissed, visible]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisible(false);
        setDismissed(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="sponsor-ad-title"
      className="fixed inset-x-3 bottom-20 z-40 mx-auto max-w-[400px] sm:inset-x-auto sm:end-6 sm:bottom-20 sm:w-[376px] animate-[adRise_280ms_cubic-bezier(0.16,1,0.3,1)_forwards]"
    >
      <div className="overflow-hidden rounded-lg border border-parchment bg-paper shadow-[0_20px_50px_-16px_rgba(28,25,23,0.28)]">
        {/* Media Banner with Close Control */}
        <div className="relative h-32 w-full overflow-hidden bg-limestone sm:h-auto sm:aspect-[16/9]">
          {!imgError ? (
            <img
              src={ARTICLE_DATA.oilImage.src}
              alt={labels.title}
              loading="eager"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-limestone to-forest-soft">
              <Leaf className="h-8 w-8 text-forest/60" aria-hidden="true" />
            </div>
          )}

          {/* Measured contrast scrim for top metadata and close button */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 via-black/30 to-transparent"
          />

          <p className="absolute top-3 start-3.5 font-sans text-[11px] font-medium tracking-wide text-white">
            {labels.label}
          </p>

          <button
            type="button"
            onClick={handleClose}
            aria-label={labels.closeAria}
            className="absolute top-2.5 end-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-[2px] transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Copy & Primary CTA */}
        <div className="p-5">
          <h2
            id="sponsor-ad-title"
            className="font-display text-xl font-medium leading-snug text-ink [text-wrap:balance]"
          >
            {labels.title}
          </h2>

          <p className="mt-2 font-serif text-sm leading-relaxed text-muted">
            {labels.body}
          </p>

          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={BACKLINK_URL}
              target="_blank"
              rel={BACKLINK_REL}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-md bg-forest px-4 py-2 font-sans text-xs font-semibold text-white transition-colors duration-150 hover:bg-forest-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap"
            >
              <span>{labels.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-parchment bg-white px-4 py-2 font-sans text-xs font-medium text-muted transition-colors duration-150 hover:border-ink/25 hover:text-ink cursor-pointer whitespace-nowrap shrink-0"
            >
              {labels.dismiss}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
