import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, ChevronRight, Info, Scale, ShoppingBag, Star, Trash2, X } from 'lucide-react';
import type { Product } from '@/data/products';
import { getFishName } from '@/data/fishing';
import { COMPARE_LIMIT, currency, ghostButtonClass, primaryButtonClass, useLanguage } from '@/lib/ui';

type ComparePageProps = {
  products: Product[];
  onHome: () => void;
  onCatalog: () => void;
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
};

type SpecRow = { label: string; values: string[] };

const MISSING = '—';

export function ComparePage({ products, onHome, onCatalog, onOpen, onAdd, onRemove, onClear }: ComparePageProps) {
  const { t, language } = useLanguage();

  /* Specs are kept as "Label: value" strings per language, so rows are matched
     by their localized label — products of the same category line up. */
  const specRows = useMemo<SpecRow[]>(() => {
    const order: string[] = [];
    const parsed = products.map((product) => {
      const map = new Map<string, string>();
      product.specs.forEach((spec) => {
        const index = spec.indexOf(':');
        const label = (index === -1 ? t('characteristics') : spec.slice(0, index)).trim();
        const value = (index === -1 ? spec : spec.slice(index + 1)).trim();
        if (label && !map.has(label)) map.set(label, value);
        if (label && !order.includes(label)) order.push(label);
      });
      return map;
    });
    return order.map((label) => ({
      label,
      values: parsed.map((map) => map.get(label) ?? MISSING),
    }));
  }, [products, t]);

  /** A full row: the sticky label is accented when the values across products differ. */
  const row = (
    key: string,
    label: string,
    values: string[],
    render: (product: Product, value: string, index: number) => ReactNode,
  ) => {
    const differs = new Set(values).size > 1;
    return (
      <tr key={key}>
        <th
          scope="row"
          className={`sticky left-0 z-10 border-b border-r border-[var(--border)] bg-[var(--surface)] p-3 text-left align-top text-[10.5px] font-bold uppercase leading-4 tracking-[0.11em] sm:p-4 sm:text-[11px] ${
            differs ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
          }`}
        >
          <span className="flex items-start gap-1.5">
            {differs && (
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--glow)]" />
            )}
            <span>{label}</span>
          </span>
        </th>
        {products.map((product, index) => (
          <td
            key={product.id}
            className={`border-b border-l border-[var(--border)] p-3 align-top text-sm leading-6 sm:p-4 ${
              differs ? 'bg-[var(--accent-soft)] font-bold text-[var(--ink)]' : 'font-semibold text-[var(--ink-2)]'
            }`}
          >
            {render(product, values[index] ?? MISSING, index)}
          </td>
        ))}
      </tr>
    );
  };

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
        <button type="button" className="transition hover:text-[var(--accent)]" onClick={onHome}>
          {t('home')}
        </button>
        <ChevronRight size={13} />
        <span className="text-[var(--ink-2)]">{t('compareTitle')}</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="eyebrow">{t('compare')}</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl">
            {t('compareTitle')}
          </h1>
          <p className="mt-3 text-[15px] leading-7 text-[var(--ink-2)]">{t('compareText')}</p>
        </div>

        {products.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--ink-2)]">
              <Scale size={15} className="text-[var(--accent)]" /> {products.length} / {COMPARE_LIMIT}
            </span>
            <button type="button" onClick={onClear} className={ghostButtonClass}>
              <Trash2 size={16} /> {t('compareClear')}
            </button>
          </div>
        )}
      </div>

      {products.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-16 text-center sm:py-20">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <Scale size={24} />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink)]">
            {t('compareEmptyTitle')}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--ink-2)]">{t('compareEmptyText')}</p>
          <button type="button" onClick={onCatalog} className={`${primaryButtonClass} mt-6`}>
            {t('allProducts')} <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <>
          {products.length === 1 && (
            <div className="mt-7 flex items-start gap-2.5 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold leading-6 text-[var(--accent)]">
              <Info size={17} className="mt-1 shrink-0" /> {t('compareNeedMore')}
            </div>
          )}

          <div
            style={{ maxWidth: products.length === 1 ? 520 : products.length === 2 ? 800 : products.length === 3 ? 1000 : undefined }}
            className="mt-7 overflow-x-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_-36px_rgba(0,0,0,0.6)]"
          >
            <table
              style={{ minWidth: products.length === 1 ? 340 : products.length === 2 ? 520 : 600 }}
              className="w-full table-fixed border-collapse text-left align-top"
            >
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-[112px] border-b border-r border-[var(--border)] bg-[var(--surface)] p-3 text-left align-bottom sm:w-[168px] sm:p-4"
                  >
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                      {t('compareTitle')}
                    </span>
                  </th>
                  {products.map((product) => (
                    <th key={product.id} scope="col" className="border-b border-l border-[var(--border)] p-2.5 align-top sm:p-4">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => onOpen(product)}
                          aria-label={product.name}
                          className="group block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-3)]"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.imageAlt}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`${t('compareRemove')}: ${product.name}`}
                          title={t('compareRemove')}
                          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:border-[var(--accent-border)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                        >
                          <X size={15} />
                        </button>
                      </div>
                      {product.badge && (
                        <span className="mt-2.5 inline-block rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.05em] text-[var(--accent-ink)]">
                          {product.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpen(product)}
                        className="mt-2 block text-left font-display text-[14.5px] font-bold leading-snug text-[var(--ink)] transition hover:text-[var(--accent)] sm:text-[15.5px]"
                      >
                        {product.name}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {row(
                  'price',
                  t('price'),
                  products.map((product) => String(product.price)),
                  (product) => (
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-base font-bold text-[var(--accent)] sm:text-lg">
                        {currency(product.price)}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs font-medium text-[var(--muted)] line-through">
                          {currency(product.oldPrice)}
                        </span>
                      )}
                    </span>
                  ),
                )}
                {row(
                  'brand',
                  t('brand'),
                  products.map((product) => product.brandName),
                  (product) => (
                    <span>
                      {product.brandName}
                      {product.isOwnBrand && (
                        <span className="mt-1 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--accent)]">
                          {t('ownBrand')}
                        </span>
                      )}
                    </span>
                  ),
                )}
                {row(
                  'category',
                  t('category'),
                  products.map((product) => product.category),
                  (product) => product.category,
                )}
                {row(
                  'rating',
                  t('rating'),
                  products.map((product) => String(product.rating)),
                  (product) => (
                    <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ink)]">
                      <Star size={14} className="text-[var(--accent)]" fill="currentColor" strokeWidth={0} />
                      {product.rating}
                    </span>
                  ),
                )}
                {row(
                  'fish',
                  t('fish'),
                  products.map((product) => product.fishIds.join(',') || 'all'),
                  (product) =>
                    product.fishIds.length
                      ? product.fishIds.map((fishId) => getFishName(fishId, language)).join(', ')
                      : t('allFish'),
                )}
                {specRows.map((spec) =>
                  row(`spec-${spec.label}`, spec.label, spec.values, (_product, value) => value),
                )}
                <tr>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-[var(--surface)] p-3 text-left align-middle text-[10.5px] font-bold uppercase tracking-[0.11em] text-[var(--muted)] sm:p-4"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <ShoppingBag size={14} className="text-[var(--accent)]" />
                      <span>{t('cart')}</span>
                    </span>
                  </th>
                  {products.map((product) => (
                    <td key={product.id} className="border-l border-[var(--border)] p-3 align-middle sm:p-4">
                      <button
                        type="button"
                        onClick={() => onAdd(product)}
                        aria-label={`${t('addToCart')}: ${product.name}`}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-xs font-bold text-[var(--accent-ink)] transition duration-200 hover:bg-[var(--accent-hover)] hover:shadow-[0_0_22px_var(--glow)] sm:text-[13px]"
                      >
                        <ShoppingBag size={15} /> {t('addToCart')}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs leading-5 text-[var(--muted)]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--glow)]" />
            {t('compareDiffHint')}
          </p>
        </>
      )}
    </main>
  );
}
