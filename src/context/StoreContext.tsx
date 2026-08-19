import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import {
  Product,
  CartItem,
  ColorVariant,
  ProductSize,
  PersonalizationState,
  PromoCode,
  ShippingTier,
  Order,
  ProductCategory,
} from '../types/ecommerce';
import { PRODUCTS, PROMO_CODES, SHIPPING_TIERS } from '../data/products';
import {
  trackAddToCart,
  trackQuickAdd,
  trackRemoveFromCart,
  trackViewCart,
  trackBeginCheckout,
  trackWishlistToggle,
  trackViewItem,
} from '../services/analytics';

export interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreContextType {
  // Products & Collections
  products: Product[];
  activeCategory: ProductCategory;
  setActiveCategory: (cat: ProductCategory) => void;
  selectedCollection: string | null;
  setSelectedCollection: (col: string | null) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color?: ColorVariant, size?: ProductSize, quantity?: number) => void;
  quickAddToCart: (product: Product, color?: ColorVariant, size?: ProductSize) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  isFreeShipping: boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  
  // Promo code
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  discountAmount: number;
  
  // Wishlist
  wishlist: string[]; // Product IDs
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  
  // Recently Viewed & Personalization
  recentlyViewedIds: string[];
  recentlyViewedProducts: Product[];
  recordProductView: (product: Product) => void;
  personalizationState: PersonalizationState;
  setPersonalizationState: (state: PersonalizationState) => void;
  
  // Product Detail Modal (PDP)
  selectedProduct: Product | null;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;
  
  // Search Overlay
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Checkout Modal
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  checkoutStep: 'shipping' | 'payment' | 'confirmation';
  setCheckoutStep: (step: 'shipping' | 'payment' | 'confirmation') => void;
  selectedShippingTier: ShippingTier;
  setSelectedShippingTier: (tier: ShippingTier) => void;
  completedOrder: Order | null;
  setCompletedOrder: (order: Order | null) => void;
  startCheckout: () => void;
  
  // Size Guide Modal
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  
  // Analytics Debugger & GTM config
  isAnalyticsOpen: boolean;
  setIsAnalyticsOpen: (open: boolean) => void;
  isGtmConfigOpen: boolean;
  setIsGtmConfigOpen: (open: boolean) => void;
  
  // Currency & Region
  currency: 'USD' | 'EUR' | 'GBP' | 'CAD';
  setCurrency: (curr: 'USD' | 'EUR' | 'GBP' | 'CAD') => void;
  formatPrice: (amount: number) => string;
  
  // Toast notifications
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning', actionLabel?: string, onAction?: () => void) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'gms_cart_v1';
const WISHLIST_STORAGE_KEY = 'gms_wishlist_v1';
const RECENT_STORAGE_KEY = 'gms_recent_v1';
const PERSONALIZATION_STORAGE_KEY = 'gms_user_state_v1';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  
  // Personalization state
  const [personalizationState, setPersonalizationStateInternal] = useState<PersonalizationState>(() => {
    try {
      return (localStorage.getItem(PERSONALIZATION_STORAGE_KEY) as PersonalizationState) || 'new';
    } catch {
      return 'new';
    }
  });

  const setPersonalizationState = (state: PersonalizationState) => {
    setPersonalizationStateInternal(state);
    try {
      localStorage.setItem(PERSONALIZATION_STORAGE_KEY, state);
    } catch (e) {
      // Ignore
    }
  };

  // Cart State with LocalStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      // Ignore
    }
  }, [cart]);

  // Wishlist State with LocalStorage
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      // Ignore
    }
  }, [wishlist]);

  // Recently Viewed with LocalStorage
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['g-apparel-01', 'g-drink-01'];
    } catch {
      return ['g-apparel-01', 'g-drink-01'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewedIds));
    } catch (e) {
      // Ignore
    }
  }, [recentlyViewedIds]);

  // Modals & Panels
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [selectedShippingTier, setSelectedShippingTier] = useState<ShippingTier>(SHIPPING_TIERS[0]);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isGtmConfigOpen, setIsGtmConfigOpen] = useState(false);
  
  // Promo code
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  
  // Currency
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP' | 'CAD'>('USD');
  
  // Toasts
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  const showToast = (
    message: string,
    type: 'success' | 'info' | 'warning' = 'success',
    actionLabel?: string,
    onAction?: () => void
  ) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type, actionLabel, onAction }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Pricing calculations
  const freeShippingThreshold = 50.0;
  
  const cartSubtotal = useMemo(() => {
    return Number(
      cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2)
    );
  }, [cart]);

  const isFreeShipping = cartSubtotal >= freeShippingThreshold;
  const freeShippingRemaining = Math.max(0, Number((freeShippingThreshold - cartSubtotal).toFixed(2)));

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.minSpend && cartSubtotal < appliedPromo.minSpend) return 0;
    if (appliedPromo.discountType === 'percentage') {
      return Number(((cartSubtotal * appliedPromo.discountValue) / 100).toFixed(2));
    }
    return Math.min(cartSubtotal, appliedPromo.discountValue);
  }, [appliedPromo, cartSubtotal]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  // Cart operations
  const addToCart = (
    product: Product,
    color?: ColorVariant,
    size?: ProductSize,
    quantity: number = 1
  ) => {
    const selectedColor = color || product.colors[0];
    const selectedSize = size || product.sizes[0] || 'One Size';
    const itemId = `${product.id}-${selectedColor.name}-${selectedSize}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          selectedColor,
          selectedSize,
          quantity,
          addedAt: Date.now(),
        },
      ];
    });

    // Automatically transition visitor state to returning if they interact
    if (personalizationState === 'new') {
      setPersonalizationState('returning');
    }

    // GA4 Tracking
    trackAddToCart(product, quantity, selectedColor.name, selectedSize);

    showToast(
      `Added "${product.name}" (${selectedColor.name}, ${selectedSize}) to cart`,
      'success',
      'View Cart',
      () => setIsCartOpen(true)
    );
  };

  const quickAddToCart = (
    product: Product,
    color?: ColorVariant,
    size?: ProductSize
  ) => {
    const selectedColor = color || product.colors[0];
    const selectedSize = size || product.sizes[0] || 'One Size';
    const itemId = `${product.id}-${selectedColor.name}-${selectedSize}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          product,
          selectedColor,
          selectedSize,
          quantity: 1,
          addedAt: Date.now(),
        },
      ];
    });

    if (personalizationState === 'new') {
      setPersonalizationState('returning');
    }

    // GA4 Quick Add Tracking
    trackQuickAdd(product, 1, selectedColor.name, selectedSize);

    showToast(
      `Quick added "${product.name}" to cart`,
      'success',
      'View Cart',
      () => setIsCartOpen(true)
    );
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (itemId: string) => {
    const itemToRemove = cart.find((i) => i.id === itemId);
    if (itemToRemove) {
      trackRemoveFromCart(itemToRemove);
      showToast(`Removed "${itemToRemove.product.name}" from cart`, 'info');
    }
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  // Promo Code handling
  const applyPromoCode = (codeText: string) => {
    const cleanCode = codeText.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid promo code. Try GOOGLE10 or FREESHIP' };
    }
    if (found.minSpend && cartSubtotal < found.minSpend) {
      return {
        success: false,
        message: `Order must be at least $${found.minSpend.toFixed(2)} to use ${found.code}`,
      };
    }
    setAppliedPromo(found);
    return { success: true, message: `Promo code "${found.code}" applied: ${found.description}` };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast('Promo code removed', 'info');
  };

  // Wishlist Handling
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.includes(product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== product.id));
      trackWishlistToggle(product, false);
      showToast(`Removed "${product.name}" from wishlist`, 'info');
    } else {
      setWishlist((prev) => [...prev, product.id]);
      trackWishlistToggle(product, true);
      showToast(`Added "${product.name}" to wishlist`, 'success', 'View Wishlist', () =>
        setIsWishlistOpen(true)
      );
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Recently Viewed & Product View
  const recordProductView = (product: Product) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== product.id);
      return [product.id, ...filtered].slice(0, 8);
    });
    setPersonalizationState('viewing');
    trackViewItem(product);
  };

  const recentlyViewedProducts = useMemo(() => {
    return recentlyViewedIds
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean) as Product[];
  }, [recentlyViewedIds, products]);

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    recordProductView(product);
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
  };

  const startCheckout = () => {
    setIsCartOpen(false);
    setCheckoutStep('shipping');
    setIsCheckoutOpen(true);
    trackBeginCheckout(cart, cartSubtotal);
  };

  // Currency formatting helper
  const currencyRates: Record<string, { rate: number; symbol: string }> = {
    USD: { rate: 1, symbol: '$' },
    EUR: { rate: 0.92, symbol: '€' },
    GBP: { rate: 0.79, symbol: '£' },
    CAD: { rate: 1.36, symbol: 'CA$' },
  };

  const formatPrice = (amountInUSD: number) => {
    const config = currencyRates[currency] || currencyRates.USD;
    const converted = amountInUSD * config.rate;
    return `${config.symbol}${converted.toFixed(2)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        activeCategory,
        setActiveCategory,
        selectedCollection,
        setSelectedCollection,
        cart,
        addToCart,
        quickAddToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        freeShippingThreshold,
        freeShippingRemaining,
        isFreeShipping,
        isCartOpen,
        setIsCartOpen,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        discountAmount,
        wishlist,
        toggleWishlist,
        isInWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        recentlyViewedIds,
        recentlyViewedProducts,
        recordProductView,
        personalizationState,
        setPersonalizationState,
        selectedProduct,
        openProductDetail,
        closeProductDetail,
        isSearchOpen,
        setIsSearchOpen,
        searchQuery,
        setSearchQuery,
        isCheckoutOpen,
        setIsCheckoutOpen,
        checkoutStep,
        setCheckoutStep,
        selectedShippingTier,
        setSelectedShippingTier,
        completedOrder,
        setCompletedOrder,
        startCheckout,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        isAnalyticsOpen,
        setIsAnalyticsOpen,
        isGtmConfigOpen,
        setIsGtmConfigOpen,
        currency,
        setCurrency,
        formatPrice,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
