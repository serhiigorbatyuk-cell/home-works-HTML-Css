import { ChevronRight, Minus, Plus, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import type { Product } from '@/data/products';
import { getRecommendations } from '@/data/recommendations';
import { ProductCard } from '@/components/ProductCard';
import { COMPARE_LIMIT, currency, primaryButtonClass, useLanguage } from '@/lib/ui';
import type { CartItem } from '@/lib/ui';

export function QuantityControl({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="flex h-10 items-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-2)]">
      <button
        onClick={onDecrease}
        className="flex h-full w-9 items-center justify-center text-[var(--muted)] transition hover:text-[var(--accent)]"
        aria-label={t('decreaseQuantity')}
      >
        <Minus size={15} />
      </button>
      <span className="w-6 text-center text-sm font-bold text-[var(--ink)]">{quantity}</span>
      <button
        onClick={onIncrease}
        className="flex h-full w-9 items-center justify-center text-[var(--muted)] transition hover:text-[var(--accent)]"
        aria-label={t('increaseQuantity')}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}

export function OrderSummary({
  items,
  total,
  actionLabel,
  onAction,
  showAction = true,
}: {
  items: CartItem[];
  total: number;
  actionLabel: string;
  onAction: () => void;
  showAction?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <aside className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:sticky lg:top-24">
      <h2 className="font-display text-lg font-bold text-[var(--ink)]">{t('orderSummary')}</h2>

      <div className="mt-5 space-y-4 border-b border-[var(--border)] pb-5">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="flex justify-between gap-4 text-sm">
            <span className="max-w-[190px] text-[var(--ink-2)]">
              {product.name} <span className="text-xs text-[var(--muted)]">× {quantity}</span>
            </span>
            <span className="shrink-0 font-bold text-[var(--ink)]">{currency(product.price * quantity)}</span>
          </div>
        ))}
      </div>

      <div className="space-y-3 py-5 text-sm">
        <div className="flex justify-between text-[var(--ink-2)]">
          <span>{t('items')}</span>
          <span>{currency(total)}</span>
        </div>
        <div className="flex justify-between text-[var(--ink-2)]">
          <span>{t('shipping')}</span>
          <span className="font-semibold text-[var(--accent)]">{t('carrierRates')}</span>
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-[var(--border)] pt-4">
        <span className="font-bold text-[var(--ink)]">{t('toPay')}</span>
        <span className="font-display text-2xl font-bold text-[var(--ink)]">{currency(total)}</span>
      </div>

      {showAction && (
        <button onClick={onAction} className={`${primaryButtonClass} mt-6 w-full`}>
          {actionLabel}
        </button>
      )}
    </aside>
  );
}

type CartPageProps = {
  items: CartItem[];
  onUpdate: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onCatalog: () => void;
  onCheckout: () => void;
  onOpenProduct: (product: Product) => void;
  onAdd: (product: Product) => void;
  comparedIds: string[];
  onToggleCompare: (product: Product) => void;
  favoriteIds: string[];
  onToggleFavorite: (product: Product) => void;
};

export function CartPage({
  items,
  onUpdate,
  onRemove,
  onCatalog,
  onCheckout,
  onOpenProduct,
  onAdd,
  comparedIds,
  onToggleCompare,
  favoriteIds,
  onToggleFavorite,
}: CartPageProps) {
  const { t, language } = useLanguage();
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartIds = items.map((item) => item.product.id);
  const recommendations = items.length ? getRecommendations(language, cartIds, cartIds, 4) : [];

  if (!items.length) {
    return (
      <main className="container-wide animate-fade-up py-16 sm:py-24">
        <div className="mx-auto max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <ShoppingBag size={28} />
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {t('emptyCart')}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{t('emptyCartText')}</p>
          <button onClick={onCatalog} className={`${primaryButtonClass} mt-7 px-6`}>
            {t('goCatalog')}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
          <span>{t('home')}</span>
          <ChevronRight size={13} />
          <span className="text-[var(--ink-2)]">{t('cart')}</span>
        </div>
        <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl">
          {t('cart')}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">{t('emptyCartText')}</p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_350px]">
        <section className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
          <div className="mb-2 flex items-center justify-between border-b border-[var(--border)] pb-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              {items.length} {t('positions')}
            </span>
            <button
              onClick={onCatalog}
              className="flex items-center gap-1 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-hover)]"
            >
              {t('addMoreItems')} <Plus size={15} />
            </button>
          </div>

          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex flex-col gap-3 border-b border-[var(--border)] py-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4 sm:py-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                <button
                  onClick={() => onOpenProduct(product)}
                  className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-3)] sm:h-24 sm:w-24"
                >
                  <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" />
                </button>

                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {product.category}
                  </p>
                  <button
                    onClick={() => onOpenProduct(product)}
                    className="mt-1.5 text-left font-display text-sm font-bold leading-snug text-[var(--ink)] transition hover:text-[var(--accent)] sm:text-base"
                  >
                    {product.name}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:shrink-0 sm:justify-end sm:gap-4">
                <QuantityControl
                  quantity={quantity}
                  onDecrease={() => onUpdate(product.id, quantity - 1)}
                  onIncrease={() => onUpdate(product.id, quantity + 1)}
                />
                <span className="min-w-[72px] flex-1 text-right font-display text-base font-bold text-[var(--ink)] sm:flex-none sm:min-w-[78px]">
                  {currency(product.price * quantity)}
                </span>
                <button
                  onClick={() => onRemove(product.id)}
                  className="flex h-10 w-8 shrink-0 items-center justify-center text-[var(--muted)] transition hover:text-[var(--error-text)]"
                  aria-label={`${t('remove')}: ${product.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </section>

        <OrderSummary items={items} total={total} actionLabel={t('checkout')} onAction={onCheckout} />
      </div>

      {recommendations.length > 0 && (
        <section className="mt-14 border-t border-[var(--border)] pt-12">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2">
              <Sparkles size={13} /> {t('recommendationsForCart')}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
              {t('recommendationsTitle')}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-[var(--ink-2)]">{t('recommendationsText')}</p>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {recommendations.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={onOpenProduct}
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
