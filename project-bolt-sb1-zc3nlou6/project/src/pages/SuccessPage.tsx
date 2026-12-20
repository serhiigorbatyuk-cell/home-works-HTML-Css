import { CircleCheck } from 'lucide-react';
import { currency, ghostButtonClass, primaryButtonClass, useLanguage } from '@/lib/ui';
import type { OrderDetails } from '@/lib/ui';

export function SuccessPage({
  order,
  onHome,
  onCatalog,
}: {
  order: OrderDetails;
  onHome: () => void;
  onCatalog: () => void;
}) {
  const { t } = useLanguage();

  return (
    <main className="container-wide flex min-h-[calc(100vh-260px)] animate-fade-up items-center justify-center py-12">
      <section className="relative w-full max-w-[600px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:p-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-20 blur-3xl" />

        <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_36px_var(--glow)]">
          <CircleCheck size={32} />
        </span>
        <p className="relative mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          {t('thankYou')}
        </p>
        <h1 className="relative mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
          {t('orderAccepted')}
        </h1>
        <p className="relative mx-auto mt-4 max-w-sm text-sm leading-6 text-[var(--ink-2)]">
          {order.customerName}, {t('orderAcceptedText')}
        </p>

        <div className="relative my-8 grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5 text-left text-sm sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              {t('orderNumber')}
            </p>
            <p className="mt-1.5 font-bold text-[var(--ink)]">{order.orderNumber}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{t('toPay')}</p>
            <p className="mt-1.5 font-bold text-[var(--accent)]">{currency(order.total)}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              {t('shipping')}
            </p>
            <p className="mt-1.5 font-bold text-[var(--ink)]">{order.delivery}</p>
          </div>
        </div>

        <div className="relative flex flex-col gap-3 sm:flex-row">
          <button onClick={onHome} className={`${ghostButtonClass} flex-1 px-5 py-3`}>
            {t('backHome')}
          </button>
          <button onClick={onCatalog} className={`${primaryButtonClass} flex-1 px-5 py-3`}>
            {t('goCatalog')}
          </button>
        </div>
      </section>
    </main>
  );
}
