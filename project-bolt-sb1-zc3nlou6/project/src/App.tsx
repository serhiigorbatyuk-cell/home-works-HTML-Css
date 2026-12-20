import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getProducts } from '@/data/products';
import type { CategoryFilter, Product } from '@/data/products';
import { getKit } from '@/data/fishing';
import type { FishId, KitId } from '@/data/fishing';
import type { BrandId } from '@/data/brands';
import { languages, translations } from '@/data/translations';
import type { LanguageCode, TranslationKey } from '@/data/translations';
import { AnnouncementBar, Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AssistantWidget } from '@/components/AssistantWidget';
import { CompareBar } from '@/components/CompareBar';
import { AccountDialog } from '@/components/AccountDialog';
import { HomePage } from '@/pages/HomePage';
import { CatalogPage } from '@/pages/CatalogPage';
import { ProductPage } from '@/pages/ProductPage';
import { ComparePage } from '@/pages/ComparePage';
import { MapPage } from '@/pages/MapPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { SuccessPage } from '@/pages/SuccessPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { ForecastPage } from '@/pages/ForecastPage';
import { LurePickerPage } from '@/pages/LurePickerPage';
import { COMPARE_LIMIT, LanguageContext, themeOptions } from '@/lib/ui';
import type { CartItem, LinkedAccount, OrderDetails, SectionId, Theme, View } from '@/lib/ui';

type AssistantSeed = { text: string; nonce: number } | null;

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedProductId, setSelectedProductId] = useState('river-pro-240');
  const [query, setQuery] = useState('');
  const [catalogFish, setCatalogFish] = useState<FishId | 'all'>('all');
  const [catalogBrand, setCatalogBrand] = useState<BrandId | 'all'>('all');
  const [catalogCategory, setCatalogCategory] = useState<CategoryFilter>('all');
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kliov-compare');
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];
      const knownIds = new Set(getProducts('en').map((product) => product.id));
      const unique = parsed.filter(
        (id, index, list): id is string => typeof id === 'string' && knownIds.has(id) && list.indexOf(id) === index,
      );
      return unique.slice(0, COMPARE_LIMIT);
    } catch {
      return [];
    }
  });
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kliov-favorites');
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];
      const knownIds = new Set(getProducts('en').map((product) => product.id));
      return parsed.filter(
        (id, index, list): id is string => typeof id === 'string' && knownIds.has(id) && list.indexOf(id) === index,
      );
    } catch {
      return [];
    }
  });
  const [mapFocus, setMapFocus] = useState<{ id: string | null; nonce: number }>({ id: null, nonce: 0 });
  const [account, setAccount] = useState<LinkedAccount | null>(() => {
    try {
      const saved = localStorage.getItem('kliov-account');
      const parsed: unknown = saved ? JSON.parse(saved) : null;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      const candidate = parsed as Partial<LinkedAccount>;
      if (
        typeof candidate.email !== 'string' ||
        typeof candidate.name !== 'string' ||
        !candidate.email.includes('@')
      ) {
        return null;
      }
      return {
        id: typeof candidate.id === 'string' ? candidate.id : 'local-account',
        name: candidate.name || candidate.email.split('@')[0],
        email: candidate.email,
        provider: candidate.provider === 'supabase' ? 'supabase' : 'local',
        linkedAt: typeof candidate.linkedAt === 'number' ? candidate.linkedAt : Date.now(),
      };
    } catch {
      return null;
    }
  });
  const [accountOpen, setAccountOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantSeed, setAssistantSeed] = useState<AssistantSeed>(null);
  const seedNonce = useRef(0);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kliov-cart');
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('hookline-language');
    return languages.some((item) => item.code === saved) ? (saved as LanguageCode) : 'en';
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('hookline-theme');
    return themeOptions.some((option) => option.id === saved) ? (saved as Theme) : 'light';
  });

  const products = useMemo(() => getProducts(language), [language]);
  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0];
  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => products.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product)),
    [compareIds, products],
  );
  const showCompareBar = compareProducts.length > 0 && view !== 'compare';

  useEffect(() => {
    localStorage.setItem('kliov-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kliov-compare', JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    localStorage.setItem('kliov-favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    if (account) localStorage.setItem('kliov-account', JSON.stringify(account));
    else localStorage.removeItem('kliov-account');
  }, [account]);

  useEffect(() => {
    localStorage.setItem('hookline-language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('hookline-theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Re-localize products that are already in the cart when the language changes.
  useEffect(() => {
    setCart((current) => {
      let changed = false;
      const next = current.map((item) => {
        const updated = products.find((product) => product.id === item.product.id);
        if (updated && updated !== item.product) {
          changed = true;
          return { ...item, product: updated };
        }
        return item;
      });
      return changed ? next : current;
    });
  }, [products]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigate = useCallback((nextView: View) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToCatalog = useCallback(() => {
    setCatalogFish('all');
    setCatalogBrand('all');
    setCatalogCategory('all');
    navigate('catalog');
  }, [navigate]);

  const openBrandCatalog = useCallback(
    (brandId: BrandId) => {
      setCatalogFish('all');
      setCatalogBrand(brandId);
      setCatalogCategory('all');
      navigate('catalog');
    },
    [navigate],
  );

  /** Quick jump from the home category cards: opens the catalog pre-filtered to one category. */
  const openCategoryCatalog = useCallback(
    (category: CategoryFilter) => {
      setCatalogFish('all');
      setCatalogBrand('all');
      setCatalogCategory(category);
      navigate('catalog');
    },
    [navigate],
  );

  const toggleCompare = useCallback((product: Product) => {
    setCompareIds((current) => {
      if (current.includes(product.id)) return current.filter((id) => id !== product.id);
      if (current.length >= COMPARE_LIMIT) return current;
      return [...current, product.id];
    });
  }, []);

  const removeFromCompare = useCallback((id: string) => {
    setCompareIds((current) => current.filter((item) => item !== id));
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const toggleFavorite = useCallback((product: Product) => {
    setFavoriteIds((current) =>
      current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id],
    );
  }, []);

  const favoriteProducts = useMemo(
    () =>
      favoriteIds
        .map((id) => products.find((product) => product.id === id))
        .filter((product): product is Product => Boolean(product)),
    [favoriteIds, products],
  );

  const goToMap = useCallback(
    (waterId?: string) => {
      setMapFocus((current) => ({ id: waterId ?? null, nonce: current.nonce + 1 }));
      navigate('map');
    },
    [navigate],
  );

  const goToLureCatalog = useCallback(() => {
    setCatalogFish('all');
    setCatalogBrand('all');
    setCatalogCategory('lures');
    navigate('catalog');
  }, [navigate]);

  const goToSection = (section: SectionId) => {
    const scroll = () => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (view !== 'home') {
      setView('home');
      window.setTimeout(scroll, 90);
    } else {
      scroll();
    }
  };

  const openProduct = (product: Product) => {
    setSelectedProductId(product.id);
    navigate('product');
  };

  const openAssistant = useCallback((seed?: string) => {
    setAssistantOpen(true);
    if (seed) {
      seedNonce.current += 1;
      setAssistantSeed({ text: seed, nonce: seedNonce.current });
    }
  }, []);

  const addToCart = (product: Product) =>
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      return existing
        ? current.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...current, { product, quantity: 1 }];
    });

  /** Adds every item of a ready kit to the cart, merging with what is already there. */
  const addKitToCart = useCallback(
    (kitId: KitId) => {
      const kit = getKit(kitId, language);
      setCart((current) => {
        const next = current.map((item) => ({ ...item }));
        kit.items.forEach((kitItem) => {
          const product = products.find((entry) => entry.id === kitItem.productId);
          if (!product) return;
          const existing = next.find((item) => item.product.id === product.id);
          if (existing) existing.quantity += kitItem.quantity;
          else next.push({ product, quantity: kitItem.quantity });
        });
        return next;
      });
    },
    [language, products],
  );

  const updateQuantity = (id: string, quantity: number) =>
    setCart((current) =>
      quantity < 1
        ? current.filter((item) => item.product.id !== id)
        : current.map((item) => (item.product.id === id ? { ...item, quantity } : item)),
    );

  const removeFromCart = (id: string) => setCart((current) => current.filter((item) => item.product.id !== id));

  const completeOrder = (details: OrderDetails) => {
    setCart([]);
    setOrder(details);
    navigate('success');
  };

  const t = useCallback(
    (key: TranslationKey) => translations[language][key] ?? translations.en[key],
    [language],
  );

  const contextValue = useMemo(
    () => ({ language, setLanguage, theme, setTheme, t, openAssistant }),
    [language, theme, t, openAssistant],
  );

  const cartView = (
    <CartPage
      items={cart}
      onUpdate={updateQuantity}
      onRemove={removeFromCart}
      onCatalog={goToCatalog}
      onCheckout={() => navigate('checkout')}
      onOpenProduct={openProduct}
      onAdd={addToCart}
      comparedIds={compareIds}
      onToggleCompare={toggleCompare}
      favoriteIds={favoriteIds}
      onToggleFavorite={toggleFavorite}
    />
  );

  let content;
  if (view === 'home')
    content = (
      <HomePage
        onOpen={openProduct}
        onAdd={addToCart}
        onAddKit={addKitToCart}
        onCatalog={goToCatalog}
        onMap={() => goToMap()}
        onForecast={() => navigate('forecast')}
        onLurePicker={() => navigate('lure-picker')}
        onBrandCatalog={openBrandCatalog}
        onCategoryCatalog={openCategoryCatalog}
        comparedIds={compareIds}
        onToggleCompare={toggleCompare}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    );
  if (view === 'catalog')
    content = (
      <CatalogPage
        query={query}
        onQueryChange={setQuery}
        fishFilter={catalogFish}
        brandFilter={catalogBrand}
        category={catalogCategory}
        onFishFilterChange={setCatalogFish}
        onBrandFilterChange={setCatalogBrand}
        onCategoryChange={setCatalogCategory}
        comparedIds={compareIds}
        onToggleCompare={toggleCompare}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
        onOpen={openProduct}
        onAdd={addToCart}
        onAddKit={addKitToCart}
      />
    );
  if (view === 'product')
    content = (
      <ProductPage
        product={selectedProduct}
        onBack={() => navigate('catalog')}
        onAdd={addToCart}
        onOpen={openProduct}
        onGoCart={() => navigate('cart')}
        compared={compareIds.includes(selectedProduct.id)}
        compareDisabled={compareIds.length >= COMPARE_LIMIT}
        comparedIds={compareIds}
        onToggleCompare={toggleCompare}
        favorited={favoriteIds.includes(selectedProduct.id)}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    );
  if (view === 'favorites')
    content = (
      <FavoritesPage
        products={favoriteProducts}
        onOpen={openProduct}
        onAdd={addToCart}
        comparedIds={compareIds}
        onToggleCompare={toggleCompare}
        onToggleFavorite={toggleFavorite}
        onCatalog={goToCatalog}
      />
    );
  if (view === 'forecast')
    content = (
      <ForecastPage
        onMap={(waterId) => goToMap(waterId)}
        onOpen={openProduct}
        onAdd={addToCart}
      />
    );
  if (view === 'lure-picker')
    content = <LurePickerPage onOpen={openProduct} onAdd={addToCart} onCatalogLures={goToLureCatalog} />;
  if (view === 'compare')
    content = (
      <ComparePage
        products={compareProducts}
        onHome={() => navigate('home')}
        onCatalog={goToCatalog}
        onOpen={openProduct}
        onAdd={addToCart}
        onRemove={removeFromCompare}
        onClear={clearCompare}
      />
    );
  if (view === 'map')
    content = (
      <MapPage
        key={`map-${mapFocus.nonce}`}
        initialWaterId={mapFocus.id}
        onOpen={openProduct}
        onAdd={addToCart}
        onAddKit={addKitToCart}
      />
    );
  if (view === 'cart') content = cartView;
  if (view === 'checkout')
    content = cart.length ? (
      <CheckoutPage items={cart} onBack={() => navigate('cart')} onComplete={completeOrder} />
    ) : (
      cartView
    );
  if (view === 'success' && order)
    content = <SuccessPage order={order} onHome={() => navigate('home')} onCatalog={goToCatalog} />;

  return (
    <LanguageContext.Provider value={contextValue}>
      <div
        className={`flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)] ${showCompareBar ? 'pb-32 sm:pb-24' : ''}`}
      >
        <AnnouncementBar />
        <Header
          currentView={view}
          cartCount={cartCount}
          favoritesCount={favoriteProducts.length}
          account={account}
          onAccount={() => setAccountOpen(true)}
          searchValue={query}
          onNavigate={(nextView) => {
            if (nextView === 'catalog' && view !== 'catalog') {
              setCatalogFish('all');
              setCatalogBrand('all');
              setCatalogCategory('all');
            }
            navigate(nextView);
          }}
          onSection={goToSection}
          onSearchChange={(value) => {
            setQuery(value);
            if (value && view !== 'catalog') navigate('catalog');
          }}
        />
        <div className="flex-1">{content}</div>
        <Footer onHome={() => navigate('home')} onCatalog={goToCatalog} onSection={goToSection} />
        <AssistantWidget
          open={assistantOpen}
          seed={assistantSeed}
          onOpen={() => openAssistant()}
          onClose={() => setAssistantOpen(false)}
          onAddKit={addKitToCart}
          onOpenMap={goToMap}
        />
        <AccountDialog
          open={accountOpen}
          onClose={() => setAccountOpen(false)}
          account={account}
          favoritesCount={favoriteProducts.length}
          cartCount={cartCount}
          compareCount={compareIds.length}
          onLink={setAccount}
          onUnlink={() => setAccount(null)}
        />
        {showCompareBar && (
          <CompareBar
            products={compareProducts}
            onOpen={openProduct}
            onRemove={removeFromCompare}
            onClear={clearCompare}
            onCompare={() => navigate('compare')}
          />
        )}
      </div>
    </LanguageContext.Provider>
  );
}
