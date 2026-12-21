import { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Sparkles, X } from 'lucide-react';
import { getCategories, getProducts } from '@/data/products';
import type { CategoryFilter, Product } from '@/data/products';
import { getFish, getKits } from '@/data/fishing';
import type { FishId, KitId } from '@/data/fishing';
import { getBrands } from '@/data/brands';
import type { BrandId } from '@/data/brands';
import { ProductCard } from '@/components/ProductCard';
import { KitCard } from '@/components/KitCard';
import {
  COMPARE_LIMIT,
  currency,
  menuClass,
  optionActiveClass,
  optionBase,
  optionIdleClass,
  sortOptions,
  useDismissable,
  useLanguage,
} from '@/lib/ui';
import type { SortValue } from '@/lib/ui';

type CatalogPageProps = {
  query: string;
  onQueryChange: (value: string) => void;
  fishFilter: FishId | 'all';
  brandFilter: BrandId | 'all';
  category: CategoryFilter;
  onFishFilterChange: (value: FishId | 'all') => void;
  onBrandFilterChange: (value: BrandId | 'all') => void;
  onCategoryChange: (value: CategoryFilter) => void;
  comparedIds: string[];
  onToggleCompare: (product: Product) => void;
  favoriteIds: string[];
  onToggleFavorite: (product: Product) => void;
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  onAddKit: (kitId: KitId) => void;
};

export function CatalogPage({
  query,
  onQueryChange,
  fishFilter,
  brandFilter,
  category,
  onFishFilterChange,
  onBrandFilterChange,
  onCategoryChange,
  comparedIds,
  onToggleCompare,
  favoriteIds,
  onToggleFavorite,
  onOpen,
  onAdd,
  onAddKit,
}: CatalogPageProps) {
  const { t, language, openAssistant } = useLanguage();
  const products = useMemo(() => getProducts(language), [language]);
  const categories = useMemo(() => getCategories(language), [language]);
  const fish = useMemo(() => getFish(language), [language]);
  const brands = useMemo(() => getBrands(language), [language]);
  const kits = useMemo(() => getKits(language), [language]);

  const [sort, setSort] = useState<SortValue>('popular');
  const [sortOpen, setSortOpen] = useState(false);
  const sortMenuRef = useDismissable(sortOpen, () => setSortOpen(false));
  const currentSort = sortOptions.find((option) => option.value === sort) ?? sortOptions[0];
  const [maxPrice, setMaxPrice] = useState(3000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const selectedFish = fish.find((item) => item.id === fishFilter);
  const fishKits = fishFilter === 'all' ? [] : kits.filter((kit) => kit.fishIds.includes(fishFilter));

  const filtered = useMemo(() => {
    const needle = query.toLowerCase();
    const result = products.filter(
      (product) =>
        (category === 'all' || product.categoryId === category) &&
        (fishFilter === 'all' || product.fishIds.length === 0 || product.fishIds.includes(fishFilter)) &&
        (brandFilter === 'all' || product.brandId === brandFilter) &&
        product.price <= maxPrice &&
        `${product.name} ${product.category} ${product.brandName}`.toLowerCase().includes(needle),
    );
    if (sort === 'price-low') return [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') return [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [brandFilter, category, fishFilter, maxPrice, products, query, sort]);

  const resetFilters = () => {
    onCategoryChange('all');
    setMaxPrice(3000);
    onFishFilterChange('all');
    onBrandFilterChange('all');
  };

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
            <button
              className="transition hover:text-[var(--accent)]"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              {t('home')}
            </button>
            <ChevronRight size={13} />
            <span className="text-[var(--ink-2)]">{t('catalog')}</span>
          </div>
          <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl">
            {t('fishingCatalog')}
          </h1>
          <p className="mt-3 text-sm text-[var(--muted)]">{t('findGear')}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--border-hover)] lg:hidden"
          >
            <span>{t('filters')}</span>
            <ChevronDown size={16} className={filtersOpen ? 'rotate-180 transition' : 'transition'} />
          </button>

          <div className="relative" ref={sortMenuRef}>
            <button
              type="button"
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] transition hover:border-[var(--border-hover)]"
              aria-label={`${t('sort')} ${t(currentSort.labelKey)}`}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
            >
              <span className="hidden text-[var(--muted)] sm:inline">{t('sort')}</span>
              <span className="font-bold text-[var(--ink)]">{t(currentSort.labelKey)}</span>
              <ChevronDown
                size={16}
                className={`text-[var(--muted)] ${sortOpen ? 'rotate-180 transition' : 'transition'}`}
              />
            </button>
            {sortOpen && (
              <div role="listbox" aria-label={t('sort')} className={`${menuClass} right-0 top-[52px] w-52`}>
                {sortOptions.map((option) => {
                  const active = option.value === sort;
                  return (
                    <button
                      type="button"
                      key={option.value}
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSort(option.value);
                        setSortOpen(false);
                      }}
                      className={`${optionBase} ${active ? optionActiveClass : optionIdleClass}`}
                    >
                      <span className="flex-1">{t(option.labelKey)}</span>
                      {active && <Check size={15} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[230px_1fr]">
        <aside
          className={`${
            filtersOpen ? 'block' : 'hidden'
          } rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:block lg:sticky lg:top-24`}
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[var(--ink)]">{t('filters')}</h2>
            <button
              className="text-xs font-bold text-[var(--accent)] transition hover:text-[var(--accent-hover)]"
              onClick={resetFilters}
            >
              {t('reset')}
            </button>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              {t('category')}
            </p>
            <div className="space-y-1">
              {categories.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onCategoryChange(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                    category === item.id
                      ? 'bg-[var(--accent-soft-2)] font-bold text-[var(--accent)]'
                      : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                  {category === item.id && <Check size={15} />}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 border-t border-[var(--border)] pt-6">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              {t('fish')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onFishFilterChange('all')}
                aria-pressed={fishFilter === 'all'}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  fishFilter === 'all'
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] font-bold text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--border-hover)] hover:text-[var(--ink)]'
                }`}
              >
                {t('allFish')}
              </button>
              {fish.map((item) => {
                const active = fishFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onFishFilterChange(item.id)}
                    aria-pressed={active}
                    title={item.hint}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] font-bold text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--border-hover)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
            {selectedFish && (
              <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-2.5 text-xs leading-5 text-[var(--ink-2)]">
                {selectedFish.hint}
              </p>
            )}
          </div>

          <div className="mt-7 border-t border-[var(--border)] pt-6">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              {t('brand')}
            </p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => onBrandFilterChange('all')}
                aria-pressed={brandFilter === 'all'}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  brandFilter === 'all'
                    ? 'bg-[var(--accent-soft-2)] font-bold text-[var(--accent)]'
                    : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'
                }`}
              >
                {t('allBrands')}
                {brandFilter === 'all' && <Check size={15} />}
              </button>
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onBrandFilterChange(brand.id)}
                  aria-pressed={brandFilter === brand.id}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                    brandFilter === brand.id
                      ? 'bg-[var(--accent-soft-2)] font-bold text-[var(--accent)]'
                      : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="min-w-0 truncate">{brand.name}</span>
                  {brandFilter === brand.id ? (
                    <Check size={15} className="shrink-0" />
                  ) : (
                    brand.kind === 'own' && (
                      <span className="shrink-0 rounded-full border border-[var(--border)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                        {t('ownBrand')}
                      </span>
                    )
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 border-t border-[var(--border)] pt-6">
            <div className="mb-3 flex justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span>{t('price')}</span>
              <span className="normal-case tracking-normal text-[var(--accent)]">
                {t('upTo')} {currency(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min="200"
              max="3000"
              step="100"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="w-full accent-[var(--accent)]"
            />
            <div className="mt-2 flex justify-between text-xs text-[var(--muted)]">
              <span>200 ₴</span>
              <span>3000 ₴</span>
            </div>
          </div>
        </aside>

        <section className="min-w-0">
          {fishKits.length > 0 && (
            <div className="mb-7">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="eyebrow">{t('kitsForFish')}</p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                    {selectedFish?.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openAssistant()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 text-xs font-bold text-[var(--accent)] transition hover:bg-[var(--accent-soft-2)]"
                >
                  <Sparkles size={15} /> {t('notSureFish')}
                </button>
              </div>
              <div className="grid gap-4">
                {fishKits.map((kit) => (
                  <KitCard key={kit.id} kit={kit} layout="wide" onOpen={onOpen} onAddKit={onAddKit} />
                ))}
              </div>
            </div>
          )}

          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-[var(--muted)]">
              {t('shown')} <strong className="text-[var(--ink)]">{filtered.length}</strong> {t('products')}
            </p>
            {query && (
              <button
                className="flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]"
                onClick={() => onQueryChange('')}
              >
                “{query}” <X size={14} />
              </button>
            )}
          </div>

          {filtered.length ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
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
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] py-20 text-center">
              <p className="font-display text-xl font-bold text-[var(--ink)]">{t('nothingFound')}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{t('tryFilters')}</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
