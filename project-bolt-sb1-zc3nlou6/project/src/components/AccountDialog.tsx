import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  Check,
  Heart,
  Link2,
  Lock,
  LogOut,
  Scale,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import {
  fieldLabelClass,
  ghostButtonClass,
  inputClass,
  primaryButtonClass,
  useLanguage,
} from '@/lib/ui';
import type { LinkedAccount } from '@/lib/ui';

type AccountDialogProps = {
  open: boolean;
  onClose: () => void;
  account: LinkedAccount | null;
  favoritesCount: number;
  cartCount: number;
  compareCount: number;
  /** Set when the dialog was opened because a registration-only feature was requested. */
  prompt?: 'features' | 'delivery' | null;
  onLink: (account: LinkedAccount) => void;
  onUnlink: () => void;
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function AccountDialog({
  open,
  onClose,
  account,
  favoritesCount,
  cartCount,
  compareCount,
  prompt = null,
  onLink,
  onUnlink,
}: AccountDialogProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setError('');
      setNotice('');
    }
  }, [open]);

  if (!open) return null;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanEmail = email.trim();
    const cleanName = name.trim() || cleanEmail.split('@')[0];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError(t('accountInvalidEmail'));
      return;
    }
    setError('');
    setNotice('');
    setBusy(true);
    if (supabase) {
      try {
        const { error: authError } = await supabase.auth.signInWithOtp({
          email: cleanEmail,
          options: { data: { full_name: cleanName } },
        });
        if (authError) {
          setError(t('accountLinkError'));
        } else {
          setNotice(t('accountOtpSent'));
        }
      } catch {
        setError(t('accountLinkError'));
      }
      setBusy(false);
      return;
    }
    onLink({
      id: crypto.randomUUID(),
      name: cleanName,
      email: cleanEmail,
      provider: 'local',
      linkedAt: Date.now(),
    });
    setBusy(false);
  };

  const stats = [
    { key: 'accountStatFavorites', value: favoritesCount, icon: Heart },
    { key: 'accountStatCart', value: cartCount, icon: ShoppingBag },
    { key: 'accountStatCompare', value: compareCount, icon: Scale },
  ] as const;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-dialog-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t('accountClose')}
          title={t('accountClose')}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition hover:border-[var(--border-hover)] hover:text-[var(--ink)]"
        >
          <X size={17} />
        </button>

        {account ? (
          <div>
            <div className="flex items-center gap-4 pr-10">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] font-display text-lg font-bold text-[var(--accent-ink)] shadow-[0_0_28px_var(--glow)]">
                {initials(account.name)}
              </span>
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
                  <ShieldCheck size={12} /> {t('accountLinked')}
                </p>
                <h2
                  id="account-dialog-title"
                  className="mt-2 truncate font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]"
                >
                  {account.name}
                </h2>
                <p className="truncate text-sm text-[var(--muted)]">
                  {t('accountSignedInAs')}: {account.email}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.key}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-3 text-center"
                  >
                    <Icon size={16} className="mx-auto text-[var(--accent)]" />
                    <p className="mt-2 font-display text-xl font-bold text-[var(--ink)]">{stat.value}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[var(--muted)]">{t(stat.key)}</p>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
              <Check size={14} className="text-[var(--accent)]" />
              {account.provider === 'local' ? t('accountLocalNote') : t('accountSynced')}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={onClose} className={`${primaryButtonClass} flex-1 justify-center`}>
                {t('accountClose')}
              </button>
              <button
                type="button"
                onClick={() => {
                  onUnlink();
                  onClose();
                }}
                className={`${ghostButtonClass} flex-1 justify-center`}
              >
                <LogOut size={15} /> {t('accountUnlink')}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="eyebrow flex items-center gap-2">
              {prompt ? (
                <Lock size={13} className="text-[var(--accent)]" />
              ) : (
                <Link2 size={13} className="text-[var(--accent)]" />
              )}
              {prompt ? t('authRequiredBadge') : t('account')}
            </p>
            <h2
              id="account-dialog-title"
              className="mt-2 pr-10 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]"
            >
              {prompt === 'delivery'
                ? t('deliveryAuthTitle')
                : prompt === 'features'
                  ? t('authRequiredTitle')
                  : t('accountTitle')}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--ink-2)]">
              {prompt === 'delivery'
                ? t('deliveryAuthText')
                : prompt === 'features'
                  ? t('authRequiredText')
                  : t('accountText')}
            </p>

            <ul className="mt-5 space-y-2.5">
              {(prompt === 'delivery'
                ? (['deliveryAuthBenefitMethods', 'deliveryAuthBenefitPayment', 'deliveryAuthBenefitFree'] as const)
                : prompt === 'features'
                  ? (['authRequiredBenefitMap', 'authRequiredBenefitForecast', 'authRequiredBenefitLure'] as const)
                  : (['accountBenefitFavorites', 'accountBenefitCart', 'accountBenefitCheckout'] as const)
              ).map((key) => (
                <li key={key} className="flex items-start gap-2.5 text-sm leading-5 text-[var(--ink-2)]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft-2)] text-[var(--accent)]">
                    <Check size={12} />
                  </span>
                  {t(key)}
                </li>
              ))}
            </ul>

            <form onSubmit={submit} noValidate className="mt-6 space-y-4">
              <label className="block">
                <span className={fieldLabelClass}>{t('accountName')}</span>
                <div className="relative">
                  <UserRound
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={t('accountNamePlaceholder')}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>
              <label className="block">
                <span className={fieldLabelClass}>{t('accountEmail')}</span>
                <div className="relative">
                  <Link2
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={t('accountEmailPlaceholder')}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>

              {error && (
                <p className="rounded-xl border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--error-text)]">
                  {error}
                </p>
              )}
              {notice && (
                <p className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--accent)]">
                  {notice}
                </p>
              )}

              <button type="submit" disabled={busy} className={`${primaryButtonClass} w-full justify-center disabled:opacity-60`}>
                <Link2 size={16} /> {busy ? t('accountLinking') : t('accountLink')}
              </button>
              <p className="text-center text-[11px] font-medium text-[var(--muted)]">{t('accountLocalNote')}</p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
