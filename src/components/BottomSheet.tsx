import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  closeLabel: string;
  children: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  closeLabel,
  children,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bottom-sheet-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[82vh] w-full max-w-xl overflow-hidden rounded-t-2xl border-t border-parchment bg-paper shadow-[0_-16px_48px_-12px_rgba(28,25,23,0.28)] animate-[sheetUp_220ms_cubic-bezier(0.16,1,0.3,1)_forwards]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Android drag handle */}
        <div className="flex justify-center pt-3 pb-1" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-parchment" />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-parchment px-5 pt-2 pb-4">
          <div>
            <h2
              id="bottom-sheet-title"
              className="font-display text-xl font-medium text-ink"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 font-sans text-xs text-muted">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-limestone hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto px-5 py-4 pb-8">
          {children}
        </div>
      </div>
    </div>
  );
}
