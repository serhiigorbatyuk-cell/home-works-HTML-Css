import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, CloudRainWind, Lightbulb, ShoppingBag, Sparkles } from 'lucide-react';
import type { Kit, KitId } from '@/data/fishing';
import { getFish, getFishName } from '@/data/fishing';
import { getProducts } from '@/data/products';
import type { Product } from '@/data/products';
import { currency, primaryButtonClass, useLanguage } from '@/lib/ui';

type KitCardProps = {
  kit: Kit;
  layout?: 'card' | 'wide' | 'strip';
  className?: string;
  onOpen: (product: Product) => void;
  onAddKit: (kitId: KitId) => void;
};

export function KitCard({ kit, layout = 'card', className = '', onOpen, onAddKit }: KitCardProps) {
  const { t, language } = useLanguage();
  const products = useMemo(() => getProducts(language), [language]);
  const [added, setAdded] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const entries = kit.items
    .map((item) => ({ item, product: products.find((product) => product.id === item.productId) }))
    .filter((entry): entry is { item: (typeof kit.items)[number]; product: Product } => Boolean(entry.product));

  const cover = entries[0]?.product.image;
  const fitNames = kit.fishIds.length
    ? kit.fishIds.map((id) => getFishName(id, language))
    : getFish(language).map((fish) => fish.name);

  const handleAdd = () => {
    onAddKit(kit.id);
    setAdded(true);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setAdded(false), 2000);
  };

  if (layout === 'strip') {
    return (
      <div
        className={`flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:p-5 ${className}`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
          <CloudRainWind size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <h3 className="font-display text-base font-bold text-[var(--ink)]">{kit.name}</h3>
            <span className="font-display text-base font-bold text-[var(--accent)]">{currency(kit.price)}</span>
          </div>
          <p className="mt-1 text-xs leading-5 text-[var(--ink-2)]">{kit.description}</p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`${primaryButtonClass} shrink-0 px-4 py-3 text-xs`}
          aria-live="polite"
        >
          {added ? <Check size={15} /> : <ShoppingBag size={15} />}
          {added ? t('kitAdded') : t('addKitToCart')}
        </button>
      </div>
    );
  }

  const imageBlock = (
    <div
      className={
        layout === 'wide'
          ? 'relative min-h-[190px] overflow-hidden bg-[var(--surface-3)] md:min-h-full'
          : 'relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface-3)]'
      }
    >
      {cover && (
        <img
          src={cover}
          alt={kit.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />
      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--accent-ink)] shadow-[0_0_22px_var(--glow)]">
        <Sparkles size={13} /> {t('readyKits')}
      </span>
    </div>
  );

  const infoBlock = (
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
          {kit.name}
        </h3>
        <span className="shrink-0 font-display text-lg font-bold text-[var(--accent)]">{currency(kit.price)}</span>
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--ink-2)]">{kit.description}</p>

      <div className="mt-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">{t('whyItFits')}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {fitNames.map((name) => (
            <span
              key={name}
              className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-[var(--border)] pt-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">{t('kitIncludes')}</p>
        <ul
          className={
            layout === 'wide'
              ? 'mt-2 grid gap-x-2 gap-y-1 md:grid-cols-2'
              : 'mt-2 space-y-1'
          }
        >
          {entries.map(({ item, product }) => (
            <li key={product.id}>
              <button
                type="button"
                onClick={() => onOpen(product)}
                className="group/item flex w-full items-center gap-2.5 rounded-lg p-1 text-left transition hover:bg-[var(--surface-2)]"
              >
                <img
                  src={product.image}
                  alt=""
                  loading="lazy"
                  className="h-9 w-9 shrink-0 rounded-lg border border-[var(--border)] object-cover"
                />
                <span
                  className={`min-w-0 flex-1 text-xs font-semibold leading-snug text-[var(--ink-2)] transition group-hover/item:text-[var(--accent)] sm:text-[13px] ${
                    layout === 'wide' ? '' : 'truncate'
                  }`}
                >
                  {product.name}
                </span>
                {item.quantity > 1 && (
                  <span className="shrink-0 text-[11px] font-bold text-[var(--muted)]">×{item.quantity}</span>
                )}
                {layout !== 'wide' && (
                  <span className="shrink-0 text-[11px] font-semibold text-[var(--muted)]">
                    {currency(product.price)}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
        <Lightbulb size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" />
        <p className="text-xs leading-5 text-[var(--ink-2)]">
          <span className="font-bold text-[var(--ink)]">{t('baitTip')}: </span>
          {kit.baitTip}
        </p>
      </div>

      <button type="button" onClick={handleAdd} className={`${primaryButtonClass} mt-5 w-full`} aria-live="polite">
        {added ? <Check size={17} /> : <ShoppingBag size={17} />}
        {added ? t('kitAdded') : t('addKitToCart')}
      </button>
    </div>
  );

  if (layout === 'wide') {
    return (
      <article
        className={`overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_-40px_var(--glow)] md:grid md:grid-cols-[220px_1fr] xl:grid-cols-[260px_1fr] ${className}`}
      >
        {imageBlock}
        {infoBlock}
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:border-[var(--accent-border)] hover:shadow-[0_24px_60px_-36px_var(--glow)] ${className}`}
    >
      {imageBlock}
      {infoBlock}
    </article>
  );
}
