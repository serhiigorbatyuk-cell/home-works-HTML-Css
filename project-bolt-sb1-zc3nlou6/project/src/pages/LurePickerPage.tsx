import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CloudSun,
  Droplets,
  Fish as FishIcon,
  Layers,
  Plus,
  Sparkles,
} from 'lucide-react';
import { getFish } from '@/data/fishing';
import type { FishId } from '@/data/fishing';
import { getLureRecommendation } from '@/data/lurePicker';
import type { LureDepth, LureSuggestion, LureWeather, WaterClarity } from '@/data/lurePicker';
import { getProducts } from '@/data/products';
import type { Product } from '@/data/products';
import {
  currency,
  ghostButtonClass,
  primaryButtonClass,
  useLanguage,
} from '@/lib/ui';
import type { TranslationKey } from '@/data/translations';

type LurePickerPageProps = {
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  onCatalogLures: () => void;
};

type Choice<T extends string> = { value: T; labelKey: TranslationKey };

const clarityOptions: Array<Choice<WaterClarity>> = [
  { value: 'clear', labelKey: 'clarityClear' },
  { value: 'turbid', labelKey: 'clarityTurbid' },
];

const weatherOptions: Array<Choice<LureWeather>> = [
  { value: 'calm', labelKey: 'weatherCalm' },
  { value: 'cloudy', labelKey: 'weatherCloudy' },
  { value: 'rain', labelKey: 'weatherRain' },
];

const depthOptions: Array<Choice<LureDepth>> = [
  { value: 'shallow', labelKey: 'depthShallow' },
  { value: 'deep', labelKey: 'depthDeep' },
];

export function LurePickerPage({ onOpen, onAdd, onCatalogLures }: LurePickerPageProps) {
  const { t, language } = useLanguage();
  const fishList = useMemo(() => getFish(language), [language]);
  const products = useMemo(() => getProducts(language), [language]);

  const [fishId, setFishId] = useState<FishId>('pike');
  const [clarity, setClarity] = useState<WaterClarity>('clear');
  const [weather, setWeather] = useState<LureWeather>('calm');
  const [depth, setDepth] = useState<LureDepth>('shallow');

  const selectedFish = fishList.find((fish) => fish.id === fishId) ?? fishList[0];
  const recommendation = useMemo(
    () => getLureRecommendation({ fishId, clarity, weather, depth }, language),
    [fishId, clarity, weather, depth, language],
  );

  const catalogMatches = useMemo(() => {
    const ids = [recommendation.primary.productId, recommendation.alternative.productId].filter(
      (id): id is string => Boolean(id),
    );
    return Array.from(new Set(ids))
      .map((id) => products.find((product) => product.id === id))
      .filter((product): product is Product => Boolean(product));
  }, [products, recommendation]);

  const chipClass = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition duration-200 sm:text-[13px] ${
      active
        ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] text-[var(--accent)] shadow-[0_0_22px_-10px_var(--glow)]'
        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--border-hover)] hover:text-[var(--ink)]'
    }`;

  const renderSuggestion = (suggestion: LureSuggestion, primary: boolean) => (
    <article
      className={`rounded-2xl border p-5 sm:p-6 ${
        primary
          ? 'border-[var(--accent-border)] bg-[var(--surface)] shadow-[0_22px_50px_-30px_var(--glow)]'
          : 'border-[var(--border)] bg-[var(--surface-2)]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
            primary
              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
              : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
          }`}
        >
          {primary && <Sparkles size={11} />}
          {primary ? t('lureRecommended') : t('lureAlternative')}
        </span>
      </div>

      <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
        {suggestion.name}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[var(--ink-2)]">{suggestion.why}</p>

      <dl className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {[
          { label: t('lureType'), value: suggestion.type },
          { label: t('lureColor'), value: suggestion.color },
          { label: t('lureSize'), value: suggestion.size },
          { label: t('lureRetrieve'), value: suggestion.retrieve },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3">
            <dt className="text-[10px] font-bold uppercase tracking-[0.13em] text-[var(--muted)]">{label}</dt>
            <dd className="mt-1 text-sm font-semibold leading-6 text-[var(--ink)]">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <div className="max-w-3xl">
        <p className="eyebrow">{t('lurePickerNav')}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-[var(--ink)] sm:text-5xl">
          {t('lurePickerTitle')}
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-[var(--ink-2)]">{t('lurePickerText')}</p>
      </div>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              <FishIcon size={14} className="text-[var(--accent)]" /> {t('fish')}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {fishList.map((fish) => {
                const active = fish.id === fishId;
                return (
                  <button
                    key={fish.id}
                    type="button"
                    onClick={() => setFishId(fish.id)}
                    aria-pressed={active}
                    className={chipClass(active)}
                  >
                    <FishIcon size={15} className="shrink-0" />
                    <span className="truncate">{fish.name}</span>
                  </button>
                );
              })}
            </div>
            {selectedFish && (
              <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-3 text-xs leading-5 text-[var(--ink-2)]">
                {selectedFish.hint}
              </p>
            )}
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              <Droplets size={14} className="text-[var(--accent)]" /> {t('waterClarity')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {clarityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setClarity(option.value)}
                  aria-pressed={clarity === option.value}
                  className={chipClass(clarity === option.value)}
                >
                  {t(option.labelKey)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              <CloudSun size={14} className="text-[var(--accent)]" /> {t('weatherCond')}
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {weatherOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setWeather(option.value)}
                  aria-pressed={weather === option.value}
                  className={chipClass(weather === option.value)}
                >
                  {t(option.labelKey)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              <Layers size={14} className="text-[var(--accent)]" /> {t('depthCond')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {depthOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setDepth(option.value)}
                  aria-pressed={depth === option.value}
                  className={chipClass(depth === option.value)}
                >
                  {t(option.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="flex min-w-0 flex-col gap-4">
          {renderSuggestion(recommendation.primary, true)}
          {renderSuggestion(recommendation.alternative, false)}

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <p className="eyebrow">{t('lureInCatalog')}</p>
            {catalogMatches.length > 0 ? (
              <ul className="mt-4 space-y-2.5">
                {catalogMatches.map((product) => (
                  <li
                    key={product.id}
                    className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5 transition hover:border-[var(--border-hover)]"
                  >
                    <button
                      type="button"
                      onClick={() => onOpen(product)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <img
                        src={product.image}
                        alt=""
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-xl border border-[var(--border)] object-cover"
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-[var(--ink)] transition hover:text-[var(--accent)]">
                          {product.name}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold text-[var(--muted)]">
                          {currency(product.price)}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAdd(product)}
                      aria-label={`${t('addToCart')}: ${product.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)] hover:shadow-[0_0_22px_var(--glow)]"
                    >
                      <Plus size={17} strokeWidth={2.6} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-6 text-[var(--ink-2)]">{t('lureNoProduct')}</p>
            )}
            <button type="button" onClick={onCatalogLures} className={`${ghostButtonClass} mt-4 px-4 py-2.5 text-xs`}>
              {t('lureAll')} <ArrowRight size={14} />
            </button>
          </div>

          <button type="button" onClick={onCatalogLures} className={`${primaryButtonClass} self-start px-5 py-3 text-xs sm:hidden`}>
            {t('lureAll')} <ArrowRight size={14} />
          </button>
        </section>
      </div>
    </main>
  );
}
