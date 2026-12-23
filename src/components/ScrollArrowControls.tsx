import { ArrowDown, ArrowUp } from 'lucide-react';

interface ScrollArrowControlsProps {
  isScrolled: boolean;
  hideOnMobile: boolean;
  readLabel: string;
  homeLabel: string;
  onReadArticle: () => void;
  onGoHome: () => void;
}

export function ScrollArrowControls({
  isScrolled,
  hideOnMobile,
  readLabel,
  homeLabel,
  onReadArticle,
  onGoHome,
}: ScrollArrowControlsProps) {
  return (
    <div
      className={`fixed bottom-20 start-3.5 sm:start-6 z-30 flex-col gap-2 ${
        hideOnMobile ? 'hidden sm:flex' : 'flex'
      }`}
    >
      <button
        type="button"
        onClick={onGoHome}
        aria-label={homeLabel}
        title={homeLabel}
        className={`group inline-flex h-11 w-11 items-center justify-center rounded-lg border shadow-[0_6px_18px_-6px_rgba(28,25,23,0.18)] backdrop-blur-md transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
          isScrolled
            ? 'border-forest bg-forest text-white hover:bg-forest-hover'
            : 'border-parchment bg-paper/95 text-muted hover:border-forest/50 hover:text-forest'
        }`}
      >
        <ArrowUp
          aria-hidden="true"
          className="h-4.5 w-4.5 transition-transform duration-150 group-hover:-translate-y-0.5"
        />
      </button>

      <button
        type="button"
        onClick={onReadArticle}
        aria-label={readLabel}
        title={readLabel}
        className={`group inline-flex h-11 w-11 items-center justify-center rounded-lg border shadow-[0_6px_18px_-6px_rgba(28,25,23,0.18)] backdrop-blur-md transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
          !isScrolled
            ? 'border-forest bg-forest text-white hover:bg-forest-hover'
            : 'border-parchment bg-paper/95 text-muted hover:border-forest/50 hover:text-forest'
        }`}
      >
        <ArrowDown
          aria-hidden="true"
          className="h-4.5 w-4.5 transition-transform duration-150 group-hover:translate-y-0.5"
        />
      </button>
    </div>
  );
}
