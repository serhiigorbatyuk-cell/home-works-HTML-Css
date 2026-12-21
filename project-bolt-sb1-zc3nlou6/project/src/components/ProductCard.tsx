import { ArrowRight, BadgeCheck, Check, Heart, Plus, Scale, Star } from 'lucide-react';
import type { Product } from '@/data/products';
import { currency, useLanguage } from '@/lib/ui';

export function ArrowUpRightIcon() {
  return <ArrowRight size={16} className="-rotate-45" />;
}

export function ProductCard({
  product,
  onOpen,
  onAdd,
  compared = false,
  compareDisabled = false,
  onToggleCompare,
  favorited = false,
  onToggleFavorite,
}: {
  product: Product;
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  compared?: boolean;
  /** True when the comparison already holds the maximum number of products. */
  compareDisabled?: boolean;
  onToggleCompare?: (product: Product) => void;
  favorited?: boolean;
  onToggleFavorite?: (product: Product) => void;
}) {
  const { t } = useLanguage();
  const compareLocked = compareDisabled && !compared;
  const compareTitle = compareLocked ? t('compareLimit') : compared ? t('compareRemove') : t('compareAdd');
  const favoriteTitle = favorited ? t('removeFromFavorites') : t('addToFavorites');

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[0_22px_46px_-20px_var(--glow)]">
      <div className="relative aspect-[1.12] w-full overflow-hidden bg-[var(--surface-3)]">
        <button
          type="button"
          className="absolute inset-0 h-full w-full overflow-hidden text-left"
          onClick={() => onOpen(product)}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.04em] text-[var(--accent-ink)]">
              {product.badge}
            </span>
          )}
          {product.isOwnBrand && (
            <span className="absolute right-3 top-[58px] inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm sm:top-14">
              <BadgeCheck size={11} className="text-[var(--accent)]" /> {t('ownBrand')}
            </span>
          )}
          <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] opacity-0 shadow-[0_0_18px_var(--glow)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRightIcon />
          </span>
        </button>

        {onToggleFavorite && (
          <button
            type="button"
            onClick={() => onToggleFavorite(product)}
            aria-pressed={favorited}
            title={favoriteTitle}
            aria-label={`${favoriteTitle}: ${product.name}`}
            className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition duration-200 sm:h-9 sm:w-9 ${
              favorited
                ? 'border-transparent bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_18px_var(--glow)]'
                : 'border-white/15 bg-black/60 text-white hover:border-[var(--accent-border)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]'
            }`}
          >
            <Heart size={15} fill={favorited ? 'currentColor' : 'none'} strokeWidth={2.2} />
          </button>
        )}

        {onToggleCompare && (
          <button
            type="button"
            onClick={() => {
              if (!compareLocked) onToggleCompare(product);
            }}
            aria-pressed={compared}
            disabled={compareLocked}
            title={compareTitle}
            aria-label={`${compareTitle}: ${product.name}`}
            className={`absolute bottom-3 left-3 z-10 inline-flex h-10 w-10 items-center justify-center gap-1.5 rounded-full border px-0 text-[10.5px] font-bold uppercase tracking-[0.05em] backdrop-blur-sm transition duration-200 sm:h-9 sm:w-auto sm:px-3 ${
              compared
                ? 'border-transparent bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_18px_var(--glow)]'
                : compareLocked
                  ? 'cursor-not-allowed border-white/15 bg-black/55 text-white/45'
                  : 'border-white/15 bg-black/60 text-white hover:border-[var(--accent-border)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]'
            }`}
          >
            {compared ? <Check size={14} strokeWidth={2.6} /> : <Scale size={14} />}
            <span className="hidden sm:inline">{t('compare')}</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="truncate text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--muted)] sm:text-[10.5px]">
            {product.category}
          </p>
          <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-[var(--accent)]">
            <Star size={11} fill="currentColor" strokeWidth={0} />
            {product.rating}
          </span>
        </div>

        <button
          className="text-left font-display text-[15px] font-bold leading-snug text-[var(--ink)] transition group-hover:text-[var(--accent)] sm:text-base"
          onClick={() => onOpen(product)}
        >
          {product.name}
        </button>
        <p className="mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
          {product.brandName}
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-2 pt-4">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-base font-bold text-[var(--ink)] sm:text-lg">
              {currency(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-[11px] text-[var(--muted)] line-through sm:text-xs">
                {currency(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => onAdd(product)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] transition duration-200 hover:bg-[var(--accent-hover)] hover:shadow-[0_0_22px_var(--glow)]"
            aria-label={`${t('addToCart')}: ${product.name}`}
          >
            <Plus size={18} strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </article>
  );
}
