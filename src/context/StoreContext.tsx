import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { PRODUCTS } from '../data/catalog';
import type {
  AddToCartInput,
  BagTotals,
  CartItem,
  CatalogFilter,
  Coupon,
  PageRoute,
  Product,
  ToastMessage,
} from '../types/store';
import { calculateBagTotals, resolveCoupon } from '../utils/format';

interface NavigateOptions {
  product?: Product;
  filter?: Partial<CatalogFilter>;
}

interface StoreContextValue {
  currentPage: PageRoute;
  selectedProduct: Product | null;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  sizeGuideOpen: boolean;
  setSizeGuideOpen: (open: boolean) => void;
  catalogFilter: CatalogFilter;
  setCatalogFilter: React.Dispatch<React.SetStateAction<CatalogFilter>>;
  ageVerified: boolean;
  ageDeclined: boolean;
  setAgeDeclined: (declined: boolean) => void;
  handleVerifyAge: () => void;
  cart: CartItem[];
  wishlist: string[];
  appliedCoupon: Coupon | null;
  applyCouponCode: (code: string) => { ok: boolean; error?: string };
  removeCoupon: () => void;
  bagTotals: BagTotals;
  totalBagCount: number;
  addToCart: (item: AddToCartInput) => void;
  updateCartQty: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  searchOpen: boolean;
  setSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  searchResults: Product[];
  bagDrawerOpen: boolean;
  setBagDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  accountModalOpen: boolean;
  setAccountModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (message: string, subtext?: string) => void;
  navigateTo: (page: PageRoute, options?: NavigateOptions) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  age: 'maison_soiree_18plus',
  cart: 'maison_soiree_cart',
  wishlist: 'maison_soiree_wishlist',
  coupon: 'maison_soiree_coupon',
} as const;

const VALID_PAGES: PageRoute[] = [
  'home',
  'shop-all',
  'couple-kits',
  'for-her',
  'for-him',
  'accessories',
  'build-kit',
  'product-detail',
  'wishlist',
  'bag',
  'checkout',
  'about',
  'contact',
  'faq',
  'privacy',
  'shipping',
  'terms',
];

function parseHashRoute(): { page: PageRoute; product: Product | null } {
  if (typeof window === 'undefined') return { page: 'home', product: null };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', product: null };

  if (raw.startsWith('product/')) {
    const prodId = raw.slice('product/'.length);
    const found = PRODUCTS.find((p) => p.id === prodId) ?? null;
    if (found) return { page: 'product-detail', product: found };
  }

  if (VALID_PAGES.includes(raw as PageRoute)) {
    return { page: raw as PageRoute, product: null };
  }

  return { page: 'home', product: null };
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = useMemo(() => parseHashRoute(), []);

  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(initialRoute.product);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>(() => {
    if (['couple-kits', 'for-her', 'for-him', 'accessories'].includes(initialRoute.page)) {
      return {
        category: initialRoute.page as CatalogFilter['category'],
        collection: 'all',
        experience: 'all',
      };
    }
    return { category: 'all', collection: 'all', experience: 'all' };
  });

  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.age) === 'true';
    } catch {
      return false;
    }
  });
  const [ageDeclined, setAgeDeclined] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, ['kit-romantic-evening', 'prod-champagne-slip']),
  );
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() =>
    readStorage<Coupon | null>(STORAGE_KEYS.coupon, null),
  );

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  // Sync localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(STORAGE_KEYS.coupon, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(STORAGE_KEYS.coupon);
      }
    } catch {
      // Ignore storage errors
    }
  }, [appliedCoupon]);

  // Listen to browser hashchange for back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      if (next.product) {
        setSelectedProduct(next.product);
      }
      if (['couple-kits', 'for-her', 'for-him', 'accessories'].includes(next.page)) {
        setCatalogFilter({
          category: next.page as CatalogFilter['category'],
          collection: 'all',
          experience: 'all',
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Body scroll lock & Escape key handler for overlays
  const hasAnyOverlayOpen =
    !ageVerified ||
    mobileMenuOpen ||
    bagDrawerOpen ||
    accountModalOpen ||
    Boolean(quickViewProduct) ||
    sizeGuideOpen;

  useEffect(() => {
    if (!hasAnyOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (sizeGuideOpen) setSizeGuideOpen(false);
      else if (quickViewProduct) setQuickViewProduct(null);
      else if (accountModalOpen) setAccountModalOpen(false);
      else if (bagDrawerOpen) setBagDrawerOpen(false);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    hasAnyOverlayOpen,
    sizeGuideOpen,
    quickViewProduct,
    accountModalOpen,
    bagDrawerOpen,
    mobileMenuOpen,
  ]);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback((message: string, subtext = '') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, subtext, id: Date.now() });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleVerifyAge = useCallback(() => {
    setAgeVerified(true);
    try {
      localStorage.setItem(STORAGE_KEYS.age, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const navigateTo = useCallback((page: PageRoute, options: NavigateOptions = {}) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setQuickViewProduct(null);

    if (options.product) {
      setSelectedProduct(options.product);
    }

    if (options.filter) {
      setCatalogFilter({
        category: options.filter.category ?? 'all',
        collection: options.filter.collection ?? 'all',
        experience: options.filter.experience ?? 'all',
      });
    } else if (['shop-all', 'couple-kits', 'for-her', 'for-him', 'accessories'].includes(page)) {
      const catMap: Record<string, CatalogFilter['category']> = {
        'shop-all': 'all',
        'couple-kits': 'couple-kits',
        'for-her': 'for-her',
        'for-him': 'for-him',
        accessories: 'accessories',
      };
      setCatalogFilter({ category: catMap[page] ?? 'all', collection: 'all', experience: 'all' });
    }

    setCurrentPage(page);

    const targetHash =
      page === 'home'
        ? '#/'
        : page === 'product-detail' && options.product
          ? `#/product/${options.product.id}`
          : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToCart = useCallback(
    (item: AddToCartInput) => {
      const size = item.size || 'Standard';
      const color = item.color || 'Signature';
      const quantity = item.quantity || 1;
      const variantKey = `${item.id}-${size}-${color}-${item.isCustomKit ? Date.now() : 'reg'}`;

      setCart((prev) => {
        if (!item.isCustomKit) {
          const existingIdx = prev.findIndex(
            (c) => c.id === item.id && c.size === size && c.color === color,
          );
          if (existingIdx > -1) {
            return prev.map((c, idx) =>
              idx === existingIdx ? { ...c, quantity: c.quantity + quantity } : c,
            );
          }
        }
        return [
          ...prev,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            size,
            color,
            quantity,
            isCustomKit: item.isCustomKit,
            customSummary: item.customSummary,
            cartKey: variantKey,
          },
        ];
      });

      showToast('Added to your shopping bag', item.name);
      setBagDrawerOpen(true);
    },
    [showToast],
  );

  const updateCartQty = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback(
    (cartKey: string) => {
      setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
      showToast('Item removed from bag');
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const applyCouponCode = useCallback(
    (code: string) => {
      const resolved = resolveCoupon(code);
      if (resolved) {
        setAppliedCoupon(resolved);
        showToast(`Privilege code ${resolved.code} applied`, resolved.label);
        return { ok: true };
      }
      return {
        ok: false,
        error: 'Try code SOIREE10 for 10% off your first evening box.',
      };
    },
    [showToast],
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast('Privilege code removed');
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string, productName = '') => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from saved pieces', productName);
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to your wishlist', productName);
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const totalBagCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  const bagTotals = useMemo(
    () => calculateBagTotals(cart, appliedCoupon),
    [cart, appliedCoupon],
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.experienceTag.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const value: StoreContextValue = {
    currentPage,
    selectedProduct,
    quickViewProduct,
    setQuickViewProduct,
    sizeGuideOpen,
    setSizeGuideOpen,
    catalogFilter,
    setCatalogFilter,
    ageVerified,
    ageDeclined,
    setAgeDeclined,
    handleVerifyAge,
    cart,
    wishlist,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    bagTotals,
    totalBagCount,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    mobileMenuOpen,
    setMobileMenuOpen,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    searchResults,
    bagDrawerOpen,
    setBagDrawerOpen,
    accountModalOpen,
    setAccountModalOpen,
    toast,
    dismissToast,
    showToast,
    navigateTo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
