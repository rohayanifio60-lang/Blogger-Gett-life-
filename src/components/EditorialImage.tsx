import { useState } from 'react';
import { Leaf } from 'lucide-react';
import type { ArticleImageAsset } from '../data/articleContent';
import { LinkedText } from './LinkedText';

interface EditorialImageProps {
  asset: ArticleImageAsset;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialImage({
  asset,
  aspectClass = 'aspect-[16/9]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-sm bg-limestone`}
      >
        {!hasError ? (
          <img
            src={asset.src}
            alt={asset.alt}
            loading="eager"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-limestone via-paper to-forest-soft px-6 text-center">
            <Leaf className="h-8 w-8 text-forest/60" aria-hidden="true" />
            <p className="max-w-sm font-serif text-sm italic text-muted">
              {asset.alt}
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-2 gap-y-0.5 font-sans text-xs leading-relaxed text-muted">
        <span className="font-semibold text-ink">{asset.figureNumber}</span>
        <span aria-hidden="true">—</span>
        <span>
          <LinkedText
            text={asset.caption}
            linkClassName="text-forest underline decoration-forest/35 underline-offset-2 hover:text-forest-hover hover:decoration-forest"
          />
        </span>
      </figcaption>
    </figure>
  );
}
