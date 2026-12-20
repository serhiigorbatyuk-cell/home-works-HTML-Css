import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, CreditCard } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import {
  deliveryOptionKeys,
  fieldLabelClass,
  inputClass,
  menuClass,
  optionActiveClass,
  optionBase,
  optionIdleClass,
  primaryButtonClass,
  stepCardClass,
  useDismissable,
  useLanguage,
} from '@/lib/ui';
import type { CartItem, OrderDetails } from '@/lib/ui';
import { OrderSummary } from '@/pages/CartPage';

type CheckoutPageProps = {
  items: CartItem[];
  onBack: () => void;
  onComplete: (details: OrderDetails) => void;
};

export function CheckoutPage({ items, onBack, onComplete }: CheckoutPageProps) {
  const { t } = useLanguage();
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    delivery: 'office',
    city: '',
    payment: 'cod',
  });
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const deliveryMenuRef = useDismissable(deliveryOpen, () => setDeliveryOpen(false));
  const deliveryOptions = deliveryOptionKeys.map((option) => ({ value: option.value, label: t(option.labelKey) }));
  const selectedDelivery = deliveryOptions.find((option) => option.value === form.delivery) ?? deliveryOptions[0];
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    const orderNumber = `KLV-${String(Date.now()).slice(-6)}`;
    const orderId = crypto.randomUUID();
    const deliveryLabel =
      form.delivery === 'courier'
        ? t('deliveryCourier')
        : form.delivery === 'ukrposhta'
          ? t('deliveryUkrposhta')
          : t('deliveryOffice');
    const paymentLabel = form.payment === 'online' ? t('onlinePayment') : t('cashOnDelivery');
    const delivery = `${deliveryLabel}, ${form.city}`;
    const orderDetails = { orderNumber, total, delivery, customerName: form.name };

    if (!supabase) {
      let savedOrders: unknown[] = [];
      try {
        const storedOrders = JSON.parse(localStorage.getItem('kliov-orders') ?? '[]');
        savedOrders = Array.isArray(storedOrders) ? storedOrders : [];
      } catch {
        savedOrders = [];
      }
      localStorage.setItem(
        'kliov-orders',
        JSON.stringify([
          ...savedOrders,
          { id: orderId, ...orderDetails, phone: form.phone, email: form.email, payment: paymentLabel, items },
        ]),
      );
      onComplete(orderDetails);
      return;
    }

    const { error: orderError } = await supabase.from('orders').insert({
      id: orderId,
      order_number: orderNumber,
      customer_name: form.name,
      phone: form.phone,
      email: form.email,
      delivery_method: delivery,
      payment_method: paymentLabel,
      total,
    });
    if (orderError) {
      setError(t('orderError'));
      setSubmitting(false);
      return;
    }
    const { error: itemsError } = await supabase.from('order_items').insert(
      items.map(({ product, quantity }) => ({
        order_id: orderId,
        product_id: product.id,
        product_name: product.name,
        quantity,
        unit_price: product.price,
      })),
    );
    if (itemsError) {
      setError(t('itemsError'));
      setSubmitting(false);
      return;
    }
    onComplete(orderDetails);
  };

  return (
    <main className="container-wide animate-fade-up py-8 sm:py-12">
      <button
        onClick={onBack}
        className="mb-7 flex items-center gap-2 text-sm font-bold text-[var(--muted)] transition hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} /> {t('cart')}
      </button>

      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl">
          {t('checkoutTitle')}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">{t('checkoutText')}</p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_350px]">
        <form onSubmit={submit} className="space-y-5">
          <section className={stepCardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-xs font-bold text-[var(--accent)]">
                01
              </span>
              <h2 className="font-display text-lg font-bold text-[var(--ink)]">{t('contactDetails')}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className={fieldLabelClass}>{t('fullName')}</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  placeholder={t('namePlaceholder')}
                  className={inputClass}
                />
              </label>
              <label>
                <span className={fieldLabelClass}>{t('phone')}</span>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  placeholder="+380 67 000 00 00"
                  className={inputClass}
                />
              </label>
              <label>
                <span className={fieldLabelClass}>{t('email')}</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  placeholder="you@email.com"
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          <section className={stepCardClass}>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-xs font-bold text-[var(--accent)]">
                02
              </span>
              <h2 className="font-display text-lg font-bold text-[var(--ink)]">{t('deliveryPayment')}</h2>
            </div>

            <div className="space-y-4">
              <div>
                <span className={fieldLabelClass}>{t('deliveryMethod')}</span>
                <div className="relative" ref={deliveryMenuRef}>
                  <button
                    type="button"
                    onClick={() => setDeliveryOpen(!deliveryOpen)}
                    className={`${inputClass} flex items-center justify-between gap-2 text-left`}
                    aria-label={`${t('deliveryMethod')}: ${selectedDelivery.label}`}
                    aria-haspopup="listbox"
                    aria-expanded={deliveryOpen}
                  >
                    <span className="truncate">{selectedDelivery.label}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-[var(--muted)] ${deliveryOpen ? 'rotate-180 transition' : 'transition'}`}
                    />
                  </button>
                  {deliveryOpen && (
                    <div
                      role="listbox"
                      aria-label={t('deliveryMethod')}
                      className={`${menuClass} left-0 right-0 top-[52px]`}
                    >
                      {deliveryOptions.map((option) => {
                        const active = option.value === form.delivery;
                        return (
                          <button
                            type="button"
                            key={option.value}
                            role="option"
                            aria-selected={active}
                            onClick={() => {
                              update('delivery', option.value);
                              setDeliveryOpen(false);
                            }}
                            className={`${optionBase} ${active ? optionActiveClass : optionIdleClass}`}
                          >
                            <span className="flex-1">{option.label}</span>
                            {active && <Check size={15} />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <label className="block">
                <span className={fieldLabelClass}>{t('cityOffice')}</span>
                <input
                  required
                  value={form.city}
                  onChange={(event) => update('city', event.target.value)}
                  placeholder={t('cityPlaceholder')}
                  className={inputClass}
                />
              </label>

              <div>
                <span className={fieldLabelClass}>{t('paymentMethod')}</span>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm font-semibold transition ${
                      form.payment === 'cod'
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--border-hover)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={form.payment === 'cod'}
                      onChange={(event) => update('payment', event.target.value)}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    <CreditCard size={17} className="shrink-0 text-[var(--accent)]" />
                    <span>{t('cashOnDelivery')}</span>
                  </label>
                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm font-semibold transition ${
                      form.payment === 'online'
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--border-hover)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={form.payment === 'online'}
                      onChange={(event) => update('payment', event.target.value)}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    <CreditCard size={17} className="shrink-0 text-[var(--accent)]" />
                    <span>{t('onlinePayment')}</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {error && (
            <p className="rounded-xl border border-[var(--error-border)] bg-[var(--error-bg)] p-4 text-sm font-semibold text-[var(--error-text)]">
              {error}
            </p>
          )}

          <button disabled={submitting} type="submit" className={`${primaryButtonClass} w-full py-4`}>
            {submitting ? t('savingOrder') : t('confirmOrder')} <ArrowRight size={17} />
          </button>
        </form>

        <OrderSummary items={items} total={total} actionLabel={t('confirmOrder')} onAction={() => undefined} showAction={false} />
      </div>
    </main>
  );
}
