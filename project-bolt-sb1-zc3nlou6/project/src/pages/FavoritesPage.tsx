import { useMemo } from 'react';
import { ArrowRight, ChevronRight, Heart } from 'lucide-react';
import type { Product } from '@/data/products';
import { getRecommendations } from '@/data/recommendations';
import { ProductCard } from '@/components/ProductCard';
import { COMPARE_LIMIT, primaryButtonClass, useLanguage } from '@/lib/ui';

type FavoritesPageProps = {
  products: Product[];
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  comparedIds: string[];
  onToggleCompare: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  onCatalog: () => void;
};

export function FavoritesPage({
  products,
  onOpen,
  onAdd,
  comparedIds,
  onToggleCompare,
  onToggleFavorite,
  onCatalog,
}: FavoritesPageProps) {
  const { t, language } = useLanguage();
  const favoriteIds = useMemo(() => products.map((product) => product.id), [products]);
  const favoritesKey = favoriteIds.join(',');
  const recommendations = useMemo(
    () => getRecommendations(language, favoritesKey ? favoritesKey.split(',') : [], favoriteIds, 4),
    [language, favoritesKey, favoriteIds],
  );

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
        <button type="button" className="transition hover:text-[var(--accent)]" onClick={() => window.scrollTo({ top: 0 })}>
          {t('home')}
        </button>
        <ChevronRight size={13} />
        <span className="text-[var(--ink-2)]">{t('favorites')}</span>
      </div>

      <div className="max-w-2xl">
        <p className="eyebrow">{t('favorites')}</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl">
          {t('favorites')}
        </h1>
        <p className="mt-3 text-[15px] leading-7 text-[var(--ink-2)]">{t('favoritesText')}</p>
      </div>

      {products.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-16 text-center sm:py-20">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <Heart size={24} />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink)]">
            {t('favoritesEmptyTitle')}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--ink-2)]">{t('favoritesEmptyText')}</p>
          <button type="button" onClick={onCatalog} className={`${primaryButtonClass} mt-6`}>
            {t('allProducts')} <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <section className="mt-8">
          <p className="mb-4 text-sm text-[var(--muted)]">
            {t('shown')} <strong className="text-[var(--ink)]">{products.length}</strong> {t('products')}
          </p>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={onOpen}
                onAdd={onAdd}
                compared={comparedIds.includes(product.id)}
                compareDisabled={comparedIds.length >= COMPARE_LIMIT}
                onToggleCompare={onToggleCompare}
                favorited
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      {recommendations.length > 0 && (
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <p className="eyebrow">
            {products.length > 0 ? t('recommendationsForFavorites') : t('recommendationsEyebrow')}
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
            {t('recommendationsTitle')}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[var(--ink-2)]">{t('recommendationsText')}</p>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {recommendations.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={onOpen}
                onAdd={onAdd}
                compared={comparedIds.includes(product.id)}
                compareDisabled={comparedIds.length >= COMPARE_LIMIT}
                onToggleCompare={onToggleCompare}
                favorited={favoriteIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
