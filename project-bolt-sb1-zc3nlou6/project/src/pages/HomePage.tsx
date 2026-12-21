import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CreditCard,
  Fish as FishIcon,
  Lock,
  MapPin,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Truck,
  Waves,
  Wind,
} from 'lucide-react';
import { getCategories, getProducts } from '@/data/products';
import type { CategoryFilter, Product, ProductCategoryId } from '@/data/products';
import { getBrands } from '@/data/brands';
import type { BrandIcon, BrandId } from '@/data/brands';
import { getFish, getFishName, getKits, getPrimaryKitForFish } from '@/data/fishing';
import type { FishId, KitId } from '@/data/fishing';
import { getAllReviews } from '@/data/reviews';
import type { Review } from '@/data/reviews';
import { getRecommendations } from '@/data/recommendations';
import type { LanguageCode, TranslationKey } from '@/data/translations';
import { ArrowUpRightIcon, ProductCard } from '@/components/ProductCard';
import { AdCard } from '@/components/AdCard';
import { KitCard } from '@/components/KitCard';
import {
  ABOUT_IMAGE,
  COMPARE_LIMIT,
  HERO_IMAGE,
  ghostButtonClass,
  primaryButtonClass,
  useLanguage,
} from '@/lib/ui';

type HomePageProps = {
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  onAddKit: (kitId: KitId) => void;
  onCatalog: () => void;
  onMap: () => void;
  onForecast: () => void;
  onLurePicker: () => void;
  onDelivery: () => void;
  /** True for guests: map, forecast, lure picker and delivery prompt to sign in. */
  locked: boolean;
  onBrandCatalog: (brandId: BrandId) => void;
  onCategoryCatalog: (category: CategoryFilter) => void;
  comparedIds: string[];
  onToggleCompare: (product: Product) => void;
  favoriteIds: string[];
  onToggleFavorite: (product: Product) => void;
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

function formatReviewDate(date: string, language: LanguageCode): string {
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  try {
    return parsed.toLocaleDateString(language, { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return date;
  }
}

const brandIcons: Record<BrandIcon, typeof FishIcon> = {
  fish: FishIcon,
  wind: Wind,
  waves: Waves,
};

/** Category quick-jump cards shown on the home page, in catalog order. */
const categoryCards: Array<{ id: ProductCategoryId; descKey: TranslationKey }> = [
  { id: 'rods', descKey: 'catRodsDesc' },
  { id: 'reels', descKey: 'catReelsDesc' },
  { id: 'lures', descKey: 'catLuresDesc' },
  { id: 'lines', descKey: 'catLinesDesc' },
  { id: 'gear', descKey: 'catGearDesc' },
  { id: 'winter', descKey: 'catWinterDesc' },
  { id: 'camping', descKey: 'catCampingDesc' },
];

export function HomePage({
  onOpen,
  onAdd,
  onAddKit,
  onCatalog,
  onMap,
  onForecast,
  onLurePicker,
  onDelivery,
  locked,
  onBrandCatalog,
  onCategoryCatalog,
  comparedIds,
  onToggleCompare,
  favoriteIds,
  onToggleFavorite,
}: HomePageProps) {
  const { t, language, openAssistant } = useLanguage();
  const products = useMemo(() => getProducts(language), [language]);
  const recommendations = useMemo(
    () => getRecommendations(language, favoriteIds, favoriteIds, 4),
    [language, favoriteIds],
  );
  const fishList = useMemo(() => getFish(language), [language]);
  const kits = useMemo(() => getKits(language), [language]);
  const brands = useMemo(() => getBrands(language), [language]);
  const categories = useMemo(() => getCategories(language), [language]);
  const allReviews = useMemo(() => getAllReviews(), []);
  const productById = useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);
  const categoryLabelById = useMemo(() => new Map(categories.map((item) => [item.id, item.label])), [categories]);

  const [popularCategory, setPopularCategory] = useState<CategoryFilter>('all');
  const popularProducts =
    popularCategory === 'all' ? products : products.filter((product) => product.categoryId === popularCategory);
  const compareDisabled = comparedIds.length >= COMPARE_LIMIT;

  /* Four review cards: newest catch photos from different products first, then the latest text reviews. */
  const homeReviews = useMemo(() => {
    const sorted = [...allReviews].sort((a, b) => b.date.localeCompare(a.date));
    const picks: Review[] = [];
    const usedProducts = new Set<string>();
    for (const review of sorted) {
      if (picks.length >= 4) break;
      if (review.photo && !usedProducts.has(review.productId)) {
        picks.push(review);
        usedProducts.add(review.productId);
      }
    }
    for (const review of sorted) {
      if (picks.length >= 4) break;
      if (!usedProducts.has(review.productId)) {
        picks.push(review);
        usedProducts.add(review.productId);
      }
    }
    return picks;
  }, [allReviews]);
  const reviewCount = allReviews.length;
  const averageRating = reviewCount
    ? (allReviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount).toFixed(1)
    : '0.0';
  const roundedAverage = Math.round(Number(averageRating));

  const [selectedFish, setSelectedFish] = useState<FishId>('pike');
  const selectedFishInfo = fishList.find((fish) => fish.id === selectedFish) ?? fishList[0];
  const primaryKit = kits.find((kit) => kit.id === getPrimaryKitForFish(selectedFish)) ?? kits[0];
  const stormKit = kits.find((kit) => kit.id === 'storm-weather') ?? kits[kits.length - 1];

  const features = [
    { icon: Truck, title: t('featureShipping'), text: t('featureShippingText') },
    { icon: ShieldCheck, title: t('featureQuality'), text: t('featureQualityText') },
    { icon: ThumbsUp, title: t('featureApproved'), text: t('featureApprovedText') },
    { icon: RotateCcw, title: t('featureReturns'), text: t('featureReturnsText') },
  ];

  const deliveryMethods = [
    { icon: Truck, label: t('deliveryOffice') },
    { icon: PackageCheck, label: t('deliveryCourier') },
    { icon: MapPin, label: t('deliveryUkrposhta') },
  ];

  return (
    <main className="animate-fade-up">
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-[var(--border)] bg-black">
        <img
          src={HERO_IMAGE}
          alt={t('heroImageAlt')}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,6,4,0.97)_0%,rgba(3,6,4,0.9)_34%,rgba(3,6,4,0.55)_66%,rgba(3,6,4,0.2)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(3,6,4,0.45)_0%,rgba(3,6,4,0)_30%,rgba(3,6,4,0.6)_100%)]" />

        <div className="container-wide relative flex min-h-[520px] items-center py-12 sm:min-h-[640px] sm:py-20 lg:min-h-[700px]">
          <div className="max-w-[660px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
              {t('heroBadge')}
            </span>

            <h1 className="mt-5 font-display text-[34px] font-bold leading-[1.05] tracking-[-0.035em] text-white sm:mt-6 sm:text-[56px] sm:leading-[1.03] lg:text-[70px]">
              <span className="block">{t('heroTitleOne')}</span>
              <span className="mt-1 block text-[var(--accent)] [text-shadow:0_0_42px_var(--glow)]">
                {t('heroTitleTwo')}
              </span>
            </h1>

            <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-white/70 sm:text-base">
              {t('heroDescription')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onCatalog}
                className={`${primaryButtonClass} px-6 py-3.5 uppercase tracking-[0.06em]`}
              >
                {t('goCatalog')} <ArrowRight size={17} />
              </button>
              <button
                onClick={() => scrollToId('featured')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-white backdrop-blur-sm transition duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
              >
                {t('seeCombos')}
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1 text-[var(--accent)]">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span className="text-sm text-white/65">{t('ratingLine')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="container-wide grid gap-x-6 gap-y-5 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon size={20} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-bold text-[var(--ink)]">{title}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pick by fish + ready kits */}
      <section className="relative overflow-hidden border-b border-[var(--border)] py-14 sm:py-20">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[var(--accent-soft)] blur-3xl" />
        <div className="container-wide relative">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">{t('beginnerZone')}</p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                {t('pickByFishTitle')}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('pickByFishText')}</p>
            </div>
            <button
              type="button"
              onClick={() => openAssistant()}
              className={`${ghostButtonClass} self-start lg:self-end`}
            >
              <Sparkles size={16} className="text-[var(--accent)]" /> {t('notSureFish')}
            </button>
          </div>

          <div className="mt-8 grid items-start gap-7 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="min-w-0">
              <div role="tablist" aria-label={t('fish')} className="scrollbar-hidden -mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-2">
                {fishList.map((fish) => {
                  const active = fish.id === selectedFish;
                  return (
                    <button
                      key={fish.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedFish(fish.id)}
                      className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-bold transition duration-200 sm:shrink sm:gap-2.5 sm:py-3 ${
                        active
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] text-[var(--accent)] shadow-[0_0_26px_-10px_var(--glow)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--border-hover)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <FishIcon
                        size={16}
                        strokeWidth={2.2}
                        className={active ? 'shrink-0 text-[var(--accent)]' : 'shrink-0 text-[var(--muted)]'}
                      />
                      <span className="truncate">{fish.name}</span>
                    </button>
                  );
                })}
              </div>

              {selectedFishInfo && (
                <div key={selectedFishInfo.id} className="animate-fade-up mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    {selectedFishInfo.name}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink-2)]">{selectedFishInfo.hint}</p>
                </div>
              )}

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onMap}
                  title={locked ? t('authRequiredBadge') : undefined}
                  className={`${ghostButtonClass} w-full`}
                >
                  <MapPin size={16} className="text-[var(--accent)]" /> {t('exploreMap')}
                  {locked && <Lock size={13} className="text-[var(--muted)]" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={onForecast}
                  title={locked ? t('authRequiredBadge') : undefined}
                  className={`${ghostButtonClass} w-full`}
                >
                  <CalendarDays size={16} className="text-[var(--accent)]" /> {t('forecastNav')}
                  {locked && <Lock size={13} className="text-[var(--muted)]" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={onLurePicker}
                  title={locked ? t('authRequiredBadge') : undefined}
                  className={`${ghostButtonClass} w-full`}
                >
                  <Sparkles size={16} className="text-[var(--accent)]" /> {t('lurePickerNav')}
                  {locked && <Lock size={13} className="text-[var(--muted)]" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={onCatalog}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-hover)]"
                >
                  {t('allProducts')} <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <KitCard key={primaryKit.id} kit={primaryKit} layout="wide" onOpen={onOpen} onAddKit={onAddKit} />
              <KitCard kit={stormKit} layout="strip" onOpen={onOpen} onAddKit={onAddKit} />
            </div>
          </div>
        </div>
      </section>

      {/* Popular products with prices + category chips */}
      <section id="featured" className="scroll-mt-24 border-t border-[var(--border)] py-14 sm:py-20">
        <div className="container-wide">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">{t('fishermenChoice')}</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                {t('popularTitle')}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('popularText')}</p>
            </div>
            <button
              type="button"
              onClick={onCatalog}
              className="group hidden items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-hover)] sm:flex"
            >
              {t('allProducts')}
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label={t('category')}>
            {categories.map((category) => {
              const active = popularCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPopularCategory(category.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition duration-200 sm:text-[13px] ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_24px_-6px_var(--glow)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={onOpen}
                onAdd={onAdd}
                compared={comparedIds.includes(product.id)}
                compareDisabled={compareDisabled}
                onToggleCompare={onToggleCompare}
                favorited={favoriteIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          <p className="mt-6 text-sm text-[var(--muted)]">
            {t('shown')} <strong className="text-[var(--ink)]">{popularProducts.length}</strong> {t('products')}
          </p>

          <button type="button" onClick={onCatalog} className={`${primaryButtonClass} mt-6 w-full sm:hidden`}>
            {t('allProducts')} <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Recommendations — complementary products that work together */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('recommendationsEyebrow')}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              {t('recommendationsTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('recommendationsText')}</p>
          </div>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)]">
            <Sparkles size={13} />
            {favoriteIds.length > 0 ? t('recommendationsForFavorites') : t('recommendationsDefault')}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {recommendations.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={onOpen}
                onAdd={onAdd}
                compared={comparedIds.includes(product.id)}
                compareDisabled={compareDisabled}
                onToggleCompare={onToggleCompare}
                favorited={favoriteIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sponsored partner offer */}
      <section className="border-t border-[var(--border)] py-10 sm:py-12">
        <div className="container-wide">
          <AdCard onOpen={onOpen} />
        </div>
      </section>

      {/* Product categories — quick jump to the right gear */}
      <section id="categories" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('categoriesEyebrow')}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              {t('categoriesTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('categoriesText')}</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {categoryCards.map(({ id, descKey }) => {
              const label = categoryLabelById.get(id) ?? id;
              const count = products.filter((product) => product.categoryId === id).length;
              const cover = products.find((product) => product.categoryId === id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onCategoryCatalog(id)}
                  className="group relative flex min-h-[190px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-3)] text-left transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[0_22px_46px_-20px_var(--glow)] sm:min-h-[250px]"
                >
                  {cover && (
                    <img
                      src={cover.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10 transition duration-300 group-hover:from-black" />
                  <span
                    title={`${count} ${t('products')}`}
                    aria-label={`${count} ${t('products')}`}
                    className="absolute left-3 top-3 inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-white/15 bg-black/55 px-2 text-[11px] font-extrabold text-white backdrop-blur-sm"
                  >
                    {count}
                  </span>
                  <span className="relative block p-3.5 sm:p-5">
                    <span className="block font-display text-base font-bold leading-tight text-white sm:text-lg">{label}</span>
                    <span className="mt-1 line-clamp-2 text-[11px] leading-4 text-white/70 sm:mt-1.5 sm:text-xs sm:leading-5">{t(descKey)}</span>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--accent)] sm:mt-3 sm:text-xs">
                      {t('browseCategory')}
                      <ArrowRight size={14} className="transition duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer reviews — ratings, comments and catch photos */}
      <section id="reviews" className="scroll-mt-24 border-t border-[var(--border)] py-14 sm:py-20">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">{t('reviewsEyebrow')}</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                {t('reviewsTitle')}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('reviewsText')}</p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
              <span className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--accent)]">
                {averageRating}
              </span>
              <span className="block">
                <span className="flex items-center gap-0.5 text-[var(--accent)]" aria-label={`${t('rating')}: ${averageRating} / 5`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill={star <= roundedAverage ? 'currentColor' : 'none'}
                      strokeWidth={star <= roundedAverage ? 0 : 1.8}
                      className={star <= roundedAverage ? '' : 'text-[var(--muted)]'}
                    />
                  ))}
                </span>
                <span className="mt-1 block text-xs font-semibold text-[var(--muted)]">
                  {reviewCount} {t('reviews').toLowerCase()}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {homeReviews.map((review) => {
              const product = productById.get(review.productId);
              return (
                <article
                  key={review.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[0_22px_46px_-20px_var(--glow)]"
                >
                  {review.photo && (
                    <button
                      type="button"
                      onClick={() => product && onOpen(product)}
                      disabled={!product}
                      aria-label={product ? product.name : review.author}
                      className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-3)] text-left"
                    >
                      <img
                        src={review.photo}
                        alt={`${t('realCatchPhotos')} — ${review.author}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      {review.catchFish && (
                        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                          {getFishName(review.catchFish, language)}
                          {review.catchWeight ? ` · ${review.catchWeight}` : ''}
                        </span>
                      )}
                    </button>
                  )}

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex shrink-0 items-center gap-0.5 text-[var(--accent)]" aria-label={`${t('rating')}: ${review.rating} / 5`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={13}
                            fill={star <= review.rating ? 'currentColor' : 'none'}
                            strokeWidth={star <= review.rating ? 0 : 1.8}
                            className={star <= review.rating ? '' : 'text-[var(--muted)]'}
                          />
                        ))}
                      </span>
                      {review.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                          <BadgeCheck size={11} /> {t('verifiedPurchase')}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-6 text-[var(--ink-2)]">{review.text}</p>

                    <div className="mt-auto flex items-center gap-2.5 pt-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-[11px] font-bold text-[var(--accent)]">
                        {initials(review.author)}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-[var(--ink)]">{review.author}</span>
                        <span className="block truncate text-[11px] text-[var(--muted)]">
                          {review.location} · {formatReviewDate(review.date, language)}
                        </span>
                      </span>
                    </div>

                    {product && (
                      <button
                        type="button"
                        onClick={() => onOpen(product)}
                        className="mt-3.5 inline-flex max-w-full items-center gap-1.5 self-start rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-left text-[11px] font-bold text-[var(--ink-2)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                      >
                        <span className="truncate">{product.name}</span>
                        <ArrowUpRightIcon />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Delivery — visible to signed-in users only */}
      {!locked && (
        <section id="delivery" className="scroll-mt-24 border-t border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20">
          <div className="container-wide grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">{t('delivery')}</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                {t('fastDelivery')}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-[var(--ink-2)]">{t('sendToday')}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-2)]">
                  <CreditCard size={14} className="text-[var(--accent)]" /> {t('cashOnDelivery')}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-2)]">
                  <ShieldCheck size={14} className="text-[var(--accent)]" /> {t('onlinePayment')}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {deliveryMethods.map(({ icon: Icon, label }, index) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5 transition duration-200 hover:border-[var(--accent-border)] hover:shadow-[0_18px_40px_-24px_var(--glow)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={19} />
                    </span>
                    <span className="font-display text-xs font-bold text-[var(--muted)]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-sm font-bold leading-snug text-[var(--ink)]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Own brands */}
      <section className="border-t border-[var(--border)] py-14 sm:py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('ownBrands')}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              {t('ownBrandsTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('ownBrandsText')}</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {brands.map((brand) => {
              const Icon = brandIcons[brand.icon];
              return (
                <article
                  key={brand.id}
                  className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[0_22px_50px_-28px_var(--glow)] sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon size={21} />
                    </span>
                    {brand.kind === 'own' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--accent)]">
                        <BadgeCheck size={12} /> {t('ownBrand')}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                    {brand.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold leading-5 text-[var(--accent)]">{brand.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[var(--ink-2)]">{brand.description}</p>
                  <button
                    type="button"
                    onClick={() => onBrandCatalog(brand.id)}
                    className="group mt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-[var(--ink)] transition hover:text-[var(--accent)]"
                  >
                    {t('shopBrand')}
                    <ArrowRight size={16} className="text-[var(--accent)] transition group-hover:translate-x-0.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">{t('weAreClose')}</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-5xl">
              {t('takeToWater')}
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-7 text-[var(--ink-2)]">{t('aboutText')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={onCatalog} className={primaryButtonClass}>
                {t('goCatalog')} <ArrowRight size={17} />
              </button>
              <button
                onClick={onDelivery}
                title={locked ? t('authRequiredBadge') : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] px-5 py-3.5 text-sm font-bold text-[var(--ink)] transition duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
              >
                {t('delivery')}
                {locked && <Lock size={14} className="text-[var(--muted)]" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-3)] sm:min-h-[420px]">
            <img
              src={ABOUT_IMAGE}
              alt={t('heroImageAlt')}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {t('waterTime')}
                </p>
                <p className="mt-2 max-w-[280px] font-display text-2xl font-bold leading-tight text-white">
                  {t('seasonMood')}
                </p>
              </div>
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white sm:flex">
                <ArrowUpRightIcon />
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
