import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Heart,
  Languages,
  Lock,
  Menu,
  Palette,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react';
import { languages } from '@/data/translations';
import type { TranslationKey } from '@/data/translations';
import {
  menuClass,
  optionActiveClass,
  optionBase,
  optionIdleClass,
  themeOptions,
  useLanguage,
} from '@/lib/ui';
import type { LinkedAccount, SectionId, View } from '@/lib/ui';

type HeaderProps = {
  currentView: View;
  cartCount: number;
  favoritesCount: number;
  account: LinkedAccount | null;
  onAccount: () => void;
  searchValue: string;
  onNavigate: (view: View) => void;
  onSection: (section: SectionId) => void;
  onSearchChange: (value: string) => void;
};

function ThemeSwatch({ colors, className = 'h-6 w-6' }: { colors: [string, string, string]; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] ${className}`}
    >
      <span className="h-full w-1/2" style={{ backgroundColor: colors[0] }} />
      <span className="h-full w-1/4" style={{ backgroundColor: colors[1] }} />
      <span className="h-full w-1/4" style={{ backgroundColor: colors[2] }} />
    </span>
  );
}

export function AnnouncementBar() {
  const { t } = useLanguage();
  const messages = [t('promoOne'), t('promoTwo'), t('promoThree'), t('featureQuality')];

  return (
    <div className="marquee-mask relative overflow-hidden border-b border-black/20 bg-[var(--accent)] py-2 text-[var(--accent-ink)] sm:py-2.5">
      <span className="sr-only">{messages.join(' · ')}</span>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {[0, 1, 2].map((repeat) =>
              messages.map((message, index) => (
                <span
                  key={`${repeat}-${index}`}
                  className="flex items-center gap-5 px-5 text-[11px] font-extrabold uppercase tracking-[0.16em]"
                >
                  <span className="whitespace-nowrap">{message}</span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-ink)] opacity-70" />
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Header({
  currentView,
  cartCount,
  favoritesCount,
  account,
  onAccount,
  searchValue,
  onNavigate,
  onSection,
  onSearchChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, theme, setTheme, t } = useLanguage();

  const currentTheme = themeOptions.find((option) => option.id === theme) ?? themeOptions[0];
  const CurrentThemeIcon = currentTheme.icon;
  const currentLanguage = languages.find((item) => item.code === language) ?? languages[0];

  useEffect(() => {
    if (!themeMenuOpen && !languageMenuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) setThemeMenuOpen(false);
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) setLanguageMenuOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setThemeMenuOpen(false);
        setLanguageMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [themeMenuOpen, languageMenuOpen]);

  const navigate = (view: View) => {
    setMenuOpen(false);
    setThemeMenuOpen(false);
    setLanguageMenuOpen(false);
    onNavigate(view);
  };

  const goToSection = (section: SectionId) => {
    setMenuOpen(false);
    onSection(section);
  };

  const navItems: Array<{ key: TranslationKey; active: boolean; onClick: () => void; locked?: boolean }> = [
    { key: 'home', active: currentView === 'home', onClick: () => navigate('home') },
    { key: 'catalog', active: currentView === 'catalog' || currentView === 'compare', onClick: () => navigate('catalog') },
    { key: 'map', active: currentView === 'map', onClick: () => navigate('map'), locked: !account },
    { key: 'forecastNav', active: currentView === 'forecast', onClick: () => navigate('forecast'), locked: !account },
    { key: 'lurePickerNav', active: currentView === 'lure-picker', onClick: () => navigate('lure-picker'), locked: !account },
    { key: 'delivery', active: false, onClick: () => goToSection('delivery'), locked: !account },
    { key: 'about', active: false, onClick: () => goToSection('about') },
  ];

  const searchField = (extraClass: string) => (
    <div className={`relative ${extraClass}`}>
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--accent)]" size={20} />
      <input
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        onFocus={() => onNavigate('catalog')}
        placeholder={t('search')}
        aria-label={t('search')}
        className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] pl-12 pr-11 text-base font-medium text-[var(--ink)] outline-none transition placeholder:text-[var(--placeholder)] hover:border-[var(--border-hover)] focus:border-[var(--accent)] focus:shadow-[0_0_0_4px_var(--ring)] sm:h-14 sm:text-[17px]"
      />
      {searchValue && (
        <button
          type="button"
          onClick={() => onSearchChange('')}
          aria-label={t('clearSearch')}
          title={t('clearSearch')}
          className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl">
      <div className="header-wide flex h-14 items-center gap-2 sm:h-[74px] sm:gap-4 lg:gap-4 xl:gap-5">
        <button className="flex shrink-0 items-center gap-2.5 text-left sm:gap-3" onClick={() => navigate('home')}>
          <img
            src="/logo.png"
            alt="Hook & Line"
            className="h-10 w-auto shrink-0 rounded-xl object-contain shadow-[0_0_24px_var(--glow)] sm:h-11 lg:h-12"
          />
          <span className="hidden flex-col leading-none min-[440px]:flex">
            <span className="font-display text-[15px] font-bold uppercase tracking-[0.02em] text-[var(--ink)] sm:text-[17px]">
              Hook &amp; Line
            </span>
            <span className="mt-1.5 hidden text-[8px] font-bold uppercase tracking-[0.18em] text-[var(--muted)] sm:block sm:text-[9px] sm:tracking-[0.22em] lg:hidden xl:block 2xl:hidden">
              {t('brandTagline')}
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-3 text-sm font-semibold 2xl:flex">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={item.onClick}
              title={item.locked ? t('authRequiredBadge') : undefined}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap transition ${
                item.active ? 'text-[var(--accent)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              {t(item.key)}
              {item.locked && (
                <Lock size={12} aria-hidden="true" className={item.active ? '' : 'text-[var(--muted)]'} />
              )}
              {item.active && (
                <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--glow)]" />
              )}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
          {searchField('hidden w-[300px] shrink-0 lg:block xl:w-[400px] 2xl:w-[320px]')}

          <div className="relative hidden lg:block" ref={languageMenuRef}>
            <button
              className="flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[var(--ink)] transition hover:border-[var(--border-hover)] hover:text-[var(--accent)]"
              onClick={() => {
                setLanguageMenuOpen(!languageMenuOpen);
                setThemeMenuOpen(false);
              }}
              aria-label={`${t('language')}: ${currentLanguage.label}`}
              aria-haspopup="listbox"
              aria-expanded={languageMenuOpen}
              title={`${t('language')}: ${currentLanguage.label}`}
            >
              <Languages size={16} className="text-[var(--muted)]" />
              <span className="min-w-6 text-xs font-bold">{currentLanguage.short}</span>
              <ChevronDown size={14} className={languageMenuOpen ? 'rotate-180 transition' : 'transition'} />
            </button>
            {languageMenuOpen && (
              <div className={`${menuClass} right-0 top-[52px] w-64`} role="listbox" aria-label={t('language')}>
                {languages.map((item) => {
                  const active = item.code === language;
                  return (
                    <button
                      key={item.code}
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setLanguage(item.code);
                        setLanguageMenuOpen(false);
                      }}
                      className={`${optionBase} ${active ? optionActiveClass : optionIdleClass}`}
                    >
                      <span
                        className={`flex h-6 w-8 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold tracking-[0.04em] ${
                          active
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] text-[var(--accent)]'
                            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]'
                        }`}
                      >
                        {item.short}
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {active && <Check size={15} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative hidden lg:block" ref={themeMenuRef}>
            <button
              className="flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[var(--ink)] transition hover:border-[var(--border-hover)] hover:text-[var(--accent)]"
              onClick={() => {
                setThemeMenuOpen(!themeMenuOpen);
                setLanguageMenuOpen(false);
              }}
              aria-label={t('theme')}
              aria-haspopup="true"
              aria-expanded={themeMenuOpen}
              title={`${t('theme')}: ${t(currentTheme.labelKey)}`}
            >
              <CurrentThemeIcon size={17} className="text-[var(--accent)]" />
              <ChevronDown size={14} className={themeMenuOpen ? 'rotate-180 transition' : 'transition'} />
            </button>
            {themeMenuOpen && (
              <div className={`${menuClass} right-0 top-[52px] w-[22rem] p-2`}>
                <p className="px-2 pb-1.5 pt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                  {t('theme')}
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {themeOptions.map((option) => {
                    const active = option.id === theme;
                    return (
                      <button
                        key={option.id}
                        onClick={() => {
                          setTheme(option.id);
                          setThemeMenuOpen(false);
                        }}
                        aria-pressed={active}
                        className={`${optionBase} min-w-0 !px-2.5 !py-2 ${active ? optionActiveClass : optionIdleClass}`}
                      >
                        <ThemeSwatch colors={option.swatch} />
                        <span className="min-w-0 flex-1 truncate text-[13px]">{t(option.labelKey)}</span>
                        {active && <Check size={14} className="shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
              account
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-hover)] hover:text-[var(--accent)]'
            }`}
            onClick={onAccount}
            aria-label={account ? `${t('account')}: ${account.name}` : t('accountOpen')}
            title={account ? `${t('account')}: ${account.name}` : t('accountOpen')}
          >
            <UserRound size={18} strokeWidth={2.2} />
            {account && (
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-[var(--accent)]" />
            )}
          </button>

          <button
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
              currentView === 'favorites'
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-hover)] hover:text-[var(--accent)]'
            }`}
            onClick={() => navigate('favorites')}
            aria-label={`${t('favorites')}${favoritesCount > 0 ? `: ${favoritesCount}` : ''}`}
            title={t('favorites')}
          >
            <Heart size={18} fill={favoritesCount > 0 ? 'currentColor' : 'none'} strokeWidth={2.2} />
            {favoritesCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-1 text-[10px] font-bold text-[var(--accent)]">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            className="relative flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[var(--accent)] px-3.5 text-sm font-bold text-[var(--accent-ink)] shadow-[0_0_22px_var(--glow)] transition hover:bg-[var(--accent-hover)]"
            onClick={() => navigate('cart')}
            aria-label={t('cart')}
          >
            <ShoppingBag size={17} strokeWidth={2.4} />
            <span className="hidden sm:inline">{t('cart')}</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-ink)] px-1 text-[11px] font-bold text-[var(--accent)]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition hover:border-[var(--border-hover)] hover:text-[var(--accent)] 2xl:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('catalog')}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className="border-t border-[var(--border)] lg:hidden">
        <div className="container-wide py-2 sm:py-3">{searchField('')}</div>
      </div>

      {menuOpen && (
        <div className="max-h-[calc(100vh-170px)] overflow-y-auto border-t border-[var(--border)] bg-[var(--bg)] 2xl:hidden">
          <div className="container-wide flex flex-col gap-4 py-4 text-sm font-semibold">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={item.onClick}
                  title={item.locked ? t('authRequiredBadge') : undefined}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-3 text-left transition ${
                    item.active
                      ? 'bg-[var(--accent-soft-2)] text-[var(--accent)]'
                      : 'text-[var(--ink-2)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{t(item.key)}</span>
                  {item.locked && <Lock size={13} aria-hidden="true" className="shrink-0 text-[var(--muted)]" />}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onAccount();
              }}
              className="flex items-center gap-2.5 rounded-lg border border-[var(--border)] px-3 py-3 text-left transition hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <UserRound size={17} className="text-[var(--accent)]" />
              {account ? `${t('account')}: ${account.name}` : t('accountOpen')}
            </button>

            <div className="border-t border-[var(--border)] pt-4">
              <div className="mb-2.5 flex items-center gap-2">
                <Languages size={16} className="text-[var(--accent)]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                  {t('language')}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((item) => {
                  const active = item.code === language;
                  return (
                    <button
                      key={item.code}
                      onClick={() => setLanguage(item.code)}
                      aria-pressed={active}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-bold transition ${
                        active
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] text-[var(--accent)]'
                          : 'border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--border-hover)]'
                      }`}
                    >
                      <span className="w-6 shrink-0 text-[10px] tracking-[0.04em] opacity-70">{item.short}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-4">
              <div className="mb-2.5 flex items-center gap-2">
                <Palette size={16} className="text-[var(--accent)]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                  {t('theme')}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {themeOptions.map((option) => {
                  const active = option.id === theme;
                  return (
                    <button
                      key={option.id}
                      onClick={() => setTheme(option.id)}
                      aria-pressed={active}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-bold transition ${
                        active
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft-2)] text-[var(--accent)]'
                          : 'border-[var(--border)] text-[var(--ink-2)] hover:border-[var(--border-hover)]'
                      }`}
                    >
                      <ThemeSwatch colors={option.swatch} className="h-6 w-6" />
                      <span className="min-w-0 flex-1 truncate">{t(option.labelKey)}</span>
                      {active && <Check size={14} className="shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
