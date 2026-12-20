import { useMemo } from 'react';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { getProducts } from '@/data/products';
import type { Product } from '@/data/products';
import { currency, primaryButtonClass, useLanguage } from '@/lib/ui';

/** Sponsored partner offer card — clearly labelled as advertising. */
export function AdCard({
  onOpen,
  className = '',
}: {
  onOpen: (product: Product) => void;
  className?: string;
}) {
  const { t, language } = useLanguage();
  const product = useMemo(
    () => getProducts(language).find((entry) => entry.id === 'storm-jacket'),
    [language],
  );
  if (!product) return null;

  return (
    <aside
      aria-label={t('adLabel')}
      className={`relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="grid items-stretch gap-0 sm:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-center p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              {t('adLabel')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
              <BadgeCheck size={12} /> {t('adBadge')}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
            {t('adTitle')}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--ink-2)]">{t('adText')}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(product)}
              className={`${primaryButtonClass} px-5 py-2.5 text-sm`}
            >
              {t('adCta')} <ArrowRight size={15} />
            </button>
            <span className="font-display text-lg font-bold text-[var(--ink)]">
              {currency(product.price)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(product)}
          aria-label={`${t('adCta')}: ${product.name}`}
          className="group relative min-h-44 overflow-hidden bg-[var(--surface-2)]"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
            {t('adLabel')}
          </span>
        </button>
      </div>
    </aside>
  );
}
