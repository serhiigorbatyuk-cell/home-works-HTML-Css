import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Heart,
  Maximize2,
  Scale,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import type { Product } from '@/data/products';
import { getRecommendations } from '@/data/recommendations';
import { getProductReviews } from '@/data/reviews';
import type { Review } from '@/data/reviews';
import { getFishName } from '@/data/fishing';
import type { LanguageCode } from '@/data/translations';
import { ProductCard } from '@/components/ProductCard';
import { currency, ghostButtonClass, primaryButtonClass, useLanguage } from '@/lib/ui';

type ProductPageProps = {
  product: Product;
  onBack: () => void;
  onAdd: (product: Product) => void;
  onOpen: (product: Product) => void;
  onGoCart: () => void;
  compared: boolean;
  /** True when the comparison already holds the maximum number of products. */
  compareDisabled: boolean;
  comparedIds: string[];
  onToggleCompare: (product: Product) => void;
  favorited: boolean;
  favoriteIds: string[];
  onToggleFavorite: (product: Product) => void;
};

type LightboxState = {
  src: string;
  alt: string;
  author?: string;
  text?: string;
  catchLabel?: string;
};

function splitSpec(spec: string, fallbackLabel: string): { label: string; value: string } {
  const index = spec.indexOf(':');
  if (index === -1) return { label: fallbackLabel, value: spec };
  return { label: spec.slice(0, index).trim(), value: spec.slice(index + 1).trim() };
}

function formatReviewDate(date: string, language: LanguageCode): string {
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  try {
    return parsed.toLocaleDateString(language, { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return date;
  }
}

function initials(author: string): string {
  return author
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function ProductPage({
  product,
  onBack,
  onAdd,
  onOpen,
  onGoCart,
  compared,
  compareDisabled,
  comparedIds,
  onToggleCompare,
  favorited,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { t, language, openAssistant } = useLanguage();
  const compareLocked = compareDisabled && !compared;
  const compareTitle = compareLocked ? t('compareLimit') : compared ? t('compareRemove') : t('compareAdd');
  const favoriteTitle = favorited ? t('removeFromFavorites') : t('addToFavorites');
  const related = useMemo(
    () => getRecommendations(language, [product.id], [product.id], 3),
    [language, product.id],
  );

  const reviews = useMemo(() => getProductReviews(product.id), [product.id]);
  const catchPhotos = useMemo(
    () => Array.from(new Set(reviews.map((review) => review.photo).filter((photo): photo is string => Boolean(photo)))),
    [reviews],
  );
  const gallery = useMemo(() => [product.image, ...catchPhotos], [product.image, catchPhotos]);

  const [activePhoto, setActivePhoto] = useState(product.image);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    setActivePhoto(product.image);
    setLightbox(null);
  }, [product.id, product.image]);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [lightbox]);

  const specTiles = product.specs.map((spec) => splitSpec(spec, t('characteristics')));

  const openReviewPhoto = (review: Review) => {
    if (!review.photo) return;
    const catchLabel = review.catchFish
      ? `${getFishName(review.catchFish, language)}${review.catchWeight ? ` · ${review.catchWeight}` : ''}`
      : undefined;
    setLightbox({
      src: review.photo,
      alt: `${t('realCatchPhotos')} — ${review.author}`,
      author: review.author,
      text: review.text,
      catchLabel,
    });
  };

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <button
        onClick={onBack}
        className="mb-7 flex items-center gap-2 text-sm font-bold text-[var(--muted)] transition hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> {t('backCatalog')}
      </button>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <button
            type="button"
            onClick={() => setLightbox({ src: activePhoto, alt: product.imageAlt, author: product.name })}
            aria-label={product.name}
            className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-3)] text-left sm:aspect-[16/10] lg:aspect-[1.08]"
          >
            <img src={activePhoto} alt={product.imageAlt} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            {product.badge && (
              <span className="absolute left-5 top-5 rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.04em] text-[var(--accent-ink)] shadow-[0_0_22px_var(--glow)]">
                {product.badge}
              </span>
            )}
            <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-sm transition group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
              <Maximize2 size={15} />
            </span>
          </button>

          {gallery.length > 1 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 scrollbar-hidden">
              {gallery.map((photo, index) => {
                const active = activePhoto === photo;
                return (
                  <button
                    key={photo}
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    aria-pressed={active}
                    aria-label={index === 0 ? product.name : `${t('realCatchPhotos')} ${index}`}
                    title={index === 0 ? product.name : t('realCatchPhotos')}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[var(--surface-3)] transition ${
                      active
                        ? 'border-[var(--accent)] shadow-[0_0_18px_-4px_var(--glow)]'
                        : 'border-[var(--border)] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <div className="mb-4 flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
            <span className="text-[var(--accent)]">{product.category}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
            <span className="flex items-center gap-1 text-[var(--ink)]">
              <Star size={12} className="text-[var(--accent)]" fill="currentColor" strokeWidth={0} /> {product.rating}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
            <span className="normal-case tracking-normal text-[var(--ink-2)]">
              {t('brand')}: <strong className="text-[var(--ink)]">{product.brandName}</strong>
            </span>
            {product.isOwnBrand && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                <BadgeCheck size={12} /> {t('ownBrand')}
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-6 flex items-center gap-3">
            <span className="font-display text-3xl font-bold text-[var(--ink)]">{currency(product.price)}</span>
            {product.oldPrice && (
              <span className="text-base text-[var(--muted)] line-through">{currency(product.oldPrice)}</span>
            )}
          </div>

          <p className="mt-6 max-w-lg text-[15px] leading-7 text-[var(--ink-2)]">{product.description}</p>

          <div className="my-7 border-y border-[var(--border)] py-5">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              {t('characteristics')}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {specTiles.map((tile, index) => (
                <div
                  key={`${tile.label}-${index}`}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3"
                >
                  <p className="text-[10px] font-bold uppercase leading-4 tracking-[0.12em] text-[var(--muted)]">
                    {tile.label}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-[var(--ink)]">{tile.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => {
                onAdd(product);
                onGoCart();
              }}
              className={`${primaryButtonClass} flex-1 px-6`}
            >
              {t('addToCart')} <ShoppingBag size={17} />
            </button>
            <button onClick={() => onAdd(product)} className={`${ghostButtonClass} px-6`}>
              {t('addMore')}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <button
              type="button"
              onClick={() => openAssistant()}
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-hover)]"
            >
              <Sparkles size={16} /> {t('askAssistant')}
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(product)}
              aria-pressed={favorited}
              title={favoriteTitle}
              aria-label={`${favoriteTitle}: ${product.name}`}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition duration-200 ${
                favorited
                  ? 'border-transparent bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_22px_var(--glow)] hover:bg-[var(--accent-hover)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
              }`}
            >
              <Heart size={16} fill={favorited ? 'currentColor' : 'none'} strokeWidth={2.2} />
              {favorited ? t('removeFromFavorites') : t('addToFavorites')}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(product)}
              aria-pressed={compared}
              disabled={compareLocked}
              title={compareTitle}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition duration-200 disabled:cursor-not-allowed disabled:opacity-45 ${
                compared
                  ? 'border-transparent bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_22px_var(--glow)] hover:bg-[var(--accent-hover)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
              }`}
            >
              {compared ? <Check size={16} /> : <Scale size={16} />}
              {compared ? t('compareRemove') : t('compareAdd')}
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-[var(--muted)]">
            <Truck size={15} className="text-[var(--accent)]" /> {t('sendToday')}
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="mt-16 border-t border-[var(--border)] pt-12 sm:mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t('realCatchPhotos')}</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
                {t('reviews')}
              </h2>
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-1 font-bold text-[var(--ink)]">
                <Star size={14} className="text-[var(--accent)]" fill="currentColor" strokeWidth={0} />
                {product.rating}
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
              <span>
                {reviews.length} {t('reviews').toLowerCase()}
              </span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:border-[var(--accent-border)]"
              >
                {review.photo && (
                  <button
                    type="button"
                    onClick={() => openReviewPhoto(review)}
                    aria-label={`${t('realCatchPhotos')} — ${review.author}`}
                    className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[var(--surface-3)] text-left"
                  >
                    <img
                      src={review.photo}
                      alt={`${t('realCatchPhotos')} — ${review.author}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {review.catchFish && (
                      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                        {getFishName(review.catchFish, language)}
                        {review.catchWeight ? ` · ${review.catchWeight}` : ''}
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                      <Maximize2 size={14} />
                    </span>
                  </button>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-xs font-bold text-[var(--accent)]">
                        {initials(review.author)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[var(--ink)]">{review.author}</p>
                        <p className="truncate text-[11px] text-[var(--muted)]">
                          {review.location} · {formatReviewDate(review.date, language)}
                        </p>
                      </div>
                    </div>
                    <span className="flex shrink-0 items-center gap-0.5 text-[var(--accent)]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={12}
                          fill={star <= review.rating ? 'currentColor' : 'none'}
                          strokeWidth={star <= review.rating ? 0 : 1.8}
                          className={star <= review.rating ? '' : 'text-[var(--muted)]'}
                        />
                      ))}
                    </span>
                  </div>

                  {review.verifiedPurchase && (
                    <span className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[10.5px] font-bold text-[var(--accent)]">
                      <BadgeCheck size={12} /> {t('verifiedPurchase')}
                    </span>
                  )}

                  <p className="mt-3 text-sm leading-6 text-[var(--ink-2)]">{review.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20 border-t border-[var(--border)] pt-12">
          <div className="mb-7">
            <p className="eyebrow">{t('recommendationsForProduct')}</p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
              {t('boughtTogether')}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 lg:max-w-[960px]">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onOpen={onOpen}
                onAdd={onAdd}
                compared={comparedIds.includes(item.id)}
                compareDisabled={compareDisabled}
                onToggleCompare={onToggleCompare}
                favorited={favoriteIds.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.author ?? t('reviews')}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={t('close')}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white transition hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <X size={20} />
          </button>
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={lightbox.src} alt={lightbox.alt} className="max-h-[66vh] w-full bg-black object-contain" />
            <div className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-base font-bold text-[var(--ink)]">{lightbox.author}</p>
                {lightbox.catchLabel && (
                  <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]">
                    {lightbox.catchLabel}
                  </span>
                )}
              </div>
              {lightbox.text && <p className="mt-2 text-sm leading-6 text-[var(--ink-2)]">{lightbox.text}</p>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
