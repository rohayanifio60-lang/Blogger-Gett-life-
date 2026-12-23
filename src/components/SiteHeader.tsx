import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { UiLabels } from '../data/locales/types';
import { BACKLINK_REL, BACKLINK_URL } from '../utils/seoLinker';

interface SiteHeaderProps {
  labels: UiLabels['nav'];
}

export function SiteHeader({ labels }: SiteHeaderProps) {
  const [progress, setProgress] = useState(0);

  const navLinks = [
    { href: '#mengenal', label: labels.intro },
    { href: '#teknik', label: labels.techniques },
    { href: '#manfaat', label: labels.benefits },
    { href: '#media-pijat', label: labels.oils },
    { href: '#faq', label: labels.faq },
  ];

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="relative z-30 border-b border-parchment bg-paper/95 backdrop-blur-sm md:sticky md:top-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#beranda"
          className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          Svara Wellness
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-ink hover:underline hover:decoration-forest/50 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BACKLINK_URL}
            target="_blank"
            rel={BACKLINK_REL}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-forest px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-forest-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest whitespace-nowrap shrink-0"
          >
            <span>{labels.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Reading progress hairline (compositor-only transform) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left rtl:origin-right bg-forest transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
