import { BACKLINK_REL, BACKLINK_URL, splitWithBacklinks } from '../utils/seoLinker';

interface LinkedTextProps {
  text: string;
  className?: string;
  linkClassName?: string;
}

export function LinkedText({ text, className, linkClassName }: LinkedTextProps) {
  const segments = splitWithBacklinks(text, BACKLINK_URL);

  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.isLink ? (
          <a
            key={`${index}-${segment.text}`}
            href={segment.href ?? BACKLINK_URL}
            target="_blank"
            rel={BACKLINK_REL}
            className={linkClassName ?? 'seo-backlink'}
          >
            {segment.text}
          </a>
        ) : (
          segment.text
        ),
      )}
    </span>
  );
}
