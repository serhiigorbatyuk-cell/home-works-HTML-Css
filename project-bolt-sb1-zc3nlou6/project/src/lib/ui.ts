import { createContext, useContext, useEffect, useRef } from 'react';
import { Aperture, Flame, Flower2, Heart, Moon, Sun, Sunrise, Sunset, Waves } from 'lucide-react';
import type { LanguageCode, TranslationKey } from '@/data/translations';
import type { Product } from '@/data/products';

export type View =
  | 'home'
  | 'catalog'
  | 'product'
  | 'map'
  | 'cart'
  | 'checkout'
  | 'success'
  | 'compare'
  | 'favorites'
  | 'forecast'
  | 'lure-picker';
/** Maximum number of products kept in the comparison table at the same time. */
export const COMPARE_LIMIT = 4;
/** Sections available only to registered (signed-in) users. */
export const ACCOUNT_ONLY_VIEWS: readonly View[] = ['map', 'forecast', 'lure-picker'];
export function requiresAccount(view: View): boolean {
  return ACCOUNT_ONLY_VIEWS.includes(view);
}
export type SectionId = 'featured' | 'reviews' | 'categories' | 'delivery' | 'about';
export type Theme =
  | 'light'
  | 'dark'
  | 'ocean'
  | 'sunset'
  | 'day'
  | 'violet'
  | 'crimson'
  | 'rose'
  | 'graphite';
export type ThemeOption = {
  id: Theme;
  labelKey: TranslationKey;
  icon: typeof Sun;
  /** Preview colours: page background, card surface and accent. */
  swatch: [string, string, string];
};

export type CartItem = { product: Product; quantity: number };
export type OrderDetails = { orderNumber: string; total: number; delivery: string; customerName: string };
export type LinkedAccount = {
  id: string;
  name: string;
  email: string;
  provider: 'local' | 'supabase';
  linkedAt: number;
};

export type LanguageContextValue = {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  t: (key: TranslationKey) => string;
  /** Opens the floating fishing assistant; an optional seed message is sent right away. */
  openAssistant: (seed?: string) => void;
};

export const HERO_IMAGE =
  'https://images.pexels.com/photos/30174686/pexels-photo-30174686.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const ABOUT_IMAGE =
  'https://images.pexels.com/photos/27207261/pexels-photo-27207261.jpeg?auto=compress&cs=tinysrgb&w=1200';

/* Theme ids are persisted in localStorage, so they stay stable.
   Each theme has its own palette: page/surface tones plus accent and glow. */
export const themeOptions: ThemeOption[] = [
  { id: 'light', labelKey: 'lightTheme', icon: Sun, swatch: ['#050806', '#0b120e', '#7dff4f'] },
  { id: 'dark', labelKey: 'darkTheme', icon: Moon, swatch: ['#030705', '#08110c', '#34d399'] },
  { id: 'day', labelKey: 'dayTheme', icon: Sunrise, swatch: ['#f4f7f2', '#ffffff', '#15803d'] },
  { id: 'ocean', labelKey: 'oceanTheme', icon: Waves, swatch: ['#03080c', '#08131a', '#4fe3ff'] },
  { id: 'sunset', labelKey: 'sunsetTheme', icon: Sunset, swatch: ['#0b0705', '#140e0a', '#ff9d3f'] },
  { id: 'violet', labelKey: 'violetTheme', icon: Flower2, swatch: ['#08050f', '#100b1c', '#b78cff'] },
  { id: 'crimson', labelKey: 'crimsonTheme', icon: Flame, swatch: ['#0d0506', '#170a0c', '#ff5468'] },
  { id: 'rose', labelKey: 'roseTheme', icon: Heart, swatch: ['#0d050b', '#170b14', '#ff6ad5'] },
  { id: 'graphite', labelKey: 'graphiteTheme', icon: Aperture, swatch: ['#08090a', '#111315', '#e8edf2'] },
];

export const sortOptions = [
  { value: 'popular', labelKey: 'popular' },
  { value: 'price-low', labelKey: 'cheaper' },
  { value: 'price-high', labelKey: 'expensive' },
] as const;

export type SortValue = (typeof sortOptions)[number]['value'];

export const deliveryOptionKeys = [
  { value: 'office', labelKey: 'deliveryOffice' },
  { value: 'courier', labelKey: 'deliveryCourier' },
  { value: 'ukrposhta', labelKey: 'deliveryUkrposhta' },
] as const;

export const currency = (value: number) => `${value.toLocaleString('uk-UA')} ₴`;

export function useDismissable(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onClose();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);
  return ref;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('Language context is missing');
  return context;
}

/* Shared Tailwind recipes — colours always come from the active CSS variables. */
export const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3.5 text-sm font-bold text-[var(--accent-ink)] transition duration-200 hover:bg-[var(--accent-hover)] hover:shadow-[0_0_28px_var(--glow)] disabled:cursor-wait disabled:opacity-60';

export const ghostButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-transparent px-5 py-3.5 text-sm font-bold text-[var(--ink)] transition duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--surface-2)] hover:text-[var(--accent)]';

export const menuClass =
  'absolute z-50 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]';

export const optionBase = 'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold transition';
export const optionActiveClass = 'bg-[var(--accent-soft-2)] text-[var(--accent)]';
export const optionIdleClass = 'text-[var(--ink-2)] hover:bg-[var(--surface-3)] hover:text-[var(--ink)]';

export const inputClass =
  'h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--field)] px-4 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--placeholder)] hover:border-[var(--border-hover)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--ring)]';

export const fieldLabelClass = 'mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]';
export const stepCardClass = 'rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7';
