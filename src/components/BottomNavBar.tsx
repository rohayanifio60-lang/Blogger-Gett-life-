import { BookOpen, Globe, Home, Menu } from 'lucide-react';
import type { LanguageMeta, UiLabels } from '../data/locales/types';

interface BottomNavBarProps {
  labels: UiLabels['bottomBar'];
  currentLang: LanguageMeta;
  activeTab: 'home' | 'read' | 'menu' | 'language';
  onOpenMenu: () => void;
  onOpenLanguage: () => void;
  onReadArticle: () => void;
  onGoHome: () => void;
}

export function BottomNavBar({
  labels,
  currentLang,
  activeTab,
  onOpenMenu,
  onOpenLanguage,
  onReadArticle,
  onGoHome,
}: BottomNavBarProps) {
  return (
    <nav
      aria-label={`${labels.home} / ${labels.menu}`}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-parchment bg-paper/96 backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.12)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto grid h-16 max-w-2xl grid-cols-4 items-center px-2">
        {/* Home */}
        <button
          type="button"
          onClick={onGoHome}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 font-sans text-[11px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
            activeTab === 'home'
              ? 'font-semibold text-forest'
              : 'font-medium text-muted hover:text-ink'
          }`}
        >
          <Home className="h-[19px] w-[19px]" aria-hidden="true" />
          <span className="truncate max-w-full whitespace-nowrap">{labels.home}</span>
        </button>

        {/* Read Body to Body Article CTA */}
        <button
          type="button"
          onClick={onReadArticle}
          aria-current={activeTab === 'read' ? 'page' : undefined}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 font-sans text-[11px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
            activeTab === 'read'
              ? 'bg-forest-soft font-semibold text-forest'
              : 'font-semibold text-forest hover:bg-forest-soft/70'
          }`}
        >
          <BookOpen className="h-[19px] w-[19px]" aria-hidden="true" />
          <span className="truncate max-w-full whitespace-nowrap">{labels.readArticle}</span>
        </button>

        {/* Android-style Menu Button */}
        <button
          type="button"
          onClick={onOpenMenu}
          aria-expanded={activeTab === 'menu'}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 font-sans text-[11px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
            activeTab === 'menu'
              ? 'font-semibold text-forest'
              : 'font-medium text-muted hover:text-ink'
          }`}
        >
          <Menu className="h-[19px] w-[19px]" aria-hidden="true" />
          <span className="truncate max-w-full whitespace-nowrap">{labels.menu}</span>
        </button>

        {/* Language Switcher Button (10 languages) */}
        <button
          type="button"
          onClick={onOpenLanguage}
          aria-expanded={activeTab === 'language'}
          aria-label={`${labels.language}: ${currentLang.nativeName}`}
          className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1 font-sans text-[11px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
            activeTab === 'language'
              ? 'font-semibold text-forest'
              : 'font-medium text-muted hover:text-ink'
          }`}
        >
          <Globe className="h-[19px] w-[19px]" aria-hidden="true" />
          <span className="truncate max-w-full whitespace-nowrap">
            {currentLang.shortLabel} · {labels.language}
          </span>
        </button>
      </div>
    </nav>
  );
}
