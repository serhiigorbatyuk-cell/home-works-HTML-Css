import { Scale, X } from 'lucide-react';
import type { Product } from '@/data/products';
import { COMPARE_LIMIT, useLanguage } from '@/lib/ui';

type CompareBarProps = {
  products: Product[];
  onOpen: (product: Product) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onCompare: () => void;
};

/** Floating tray with the products picked for comparison. Hidden on the compare page itself. */
export function CompareBar({ products, onOpen, onRemove, onClear, onCompare }: CompareBarProps) {
  const { t } = useLanguage();
  if (products.length === 0) return null;

  return (
    <div
      role="region"
      aria-label={t('compareTitle')}
      className="fixed bottom-4 left-3 right-[84px] z-[60] lg:left-1/2 lg:right-auto lg:w-[760px] lg:max-w-[calc(100vw-48px)] lg:-translate-x-1/2"
    >
      <div className="flex flex-col gap-2.5 rounded-2xl border border-[var(--accent-border)] bg-[var(--surface-2)] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_34px_-10px_var(--glow)] backdrop-blur-xl sm:flex-row sm:items-center sm:gap-3 sm:p-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 max-[359px]:gap-1">
            {products.map((product) => (
              <div key={product.id} className="relative">
                <button
                  type="button"
                  onClick={() => onOpen(product)}
                  aria-label={product.name}
                  title={product.name}
                  className="block h-9 w-9 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface-3)] transition hover:border-[var(--accent)] sm:h-11 sm:w-11 max-[359px]:h-8 max-[359px]:w-8"
                >
                  <img src={product.image} alt="" className="h-full w-full object-cover" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  aria-label={`${t('compareRemove')}: ${product.name}`}
                  title={t('compareRemove')}
                  className="absolute -right-1.5 -top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-2)] shadow-[0_2px_8px_rgba(0,0,0,0.4)] transition hover:border-[var(--accent-border)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <X size={11} strokeWidth={2.8} />
                </button>
              </div>
            ))}
          </div>

          <div className="ml-1 min-w-0 flex-1">
            <p className="whitespace-nowrap text-xs font-bold text-[var(--ink)]">
              {products.length}
              <span className="text-[var(--muted)]"> / {COMPARE_LIMIT}</span>
            </p>
            <p className="hidden truncate text-[11px] leading-4 text-[var(--muted)] xl:block">
              {t('compareSelected')}
            </p>
          </div>

          <button
            type="button"
            onClick={onClear}
            aria-label={t('compareClear')}
            title={t('compareClear')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--accent-border)] hover:bg-[var(--surface-3)] hover:text-[var(--ink)] max-[359px]:h-8 max-[359px]:w-8"
          >
            <X size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={onCompare}
          className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-ink)] transition duration-200 hover:bg-[var(--accent-hover)] hover:shadow-[0_0_24px_var(--glow)] sm:w-auto"
        >
          <Scale size={16} /> {t('compareNow')}
        </button>
      </div>
    </div>
  );
}
