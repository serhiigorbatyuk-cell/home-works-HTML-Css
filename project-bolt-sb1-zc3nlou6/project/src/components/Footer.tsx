import { Lock } from 'lucide-react';
import { useLanguage } from '@/lib/ui';
import type { SectionId } from '@/lib/ui';

export function Footer({
  onHome,
  onCatalog,
  onSection,
  locked,
}: {
  onHome: () => void;
  onCatalog: () => void;
  onSection: (section: SectionId) => void;
  locked: boolean;
}) {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--footer-bg)] py-10">
      <div className="container-wide flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
        <button onClick={onHome} className="flex items-center gap-3 text-left">
          <img src="/logo.png" alt="Hook & Line" className="h-11 w-auto shrink-0 rounded-lg object-contain" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold uppercase tracking-[0.02em] text-[var(--ink)]">
              Hook &amp; Line
            </span>
            <span className="mt-1.5 text-[8.5px] font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
              {t('brandTagline')}
            </span>
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
          <button onClick={onCatalog} className="font-semibold transition hover:text-[var(--accent)]">
            {t('catalog')}
          </button>
          <button
            onClick={() => onSection('delivery')}
            title={locked ? t('authRequiredBadge') : undefined}
            className="inline-flex items-center gap-1.5 font-semibold transition hover:text-[var(--accent)]"
          >
            {t('delivery')}
            {locked && <Lock size={12} className="text-[var(--muted)]" aria-hidden="true" />}
          </button>
          <button onClick={() => onSection('about')} className="font-semibold transition hover:text-[var(--accent)]">
            {t('about')}
          </button>
          <span>© 2026 Hook &amp; Line</span>
        </div>
      </div>
    </footer>
  );
}
