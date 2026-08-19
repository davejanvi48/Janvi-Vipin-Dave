import { Product, CartItem, Order, GA4Item, GA4EventPayload } from '../types/ecommerce';

// Global dataLayer declaration for TypeScript
declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

// Config keys for localStorage
const GA4_MEASUREMENT_ID_KEY = 'gms_ga4_measurement_id';
const GTM_CONTAINER_ID_KEY = 'gms_gtm_container_id';
const ANALYTICS_LOGS_KEY = 'gms_analytics_events_log';

export interface AnalyticsConfig {
  ga4MeasurementId: string;
  gtmContainerId: string;
  debugMode: boolean;
}

// Event listeners for internal UI updates
type EventSubscriber = (payload: GA4EventPayload) => void;
const subscribers: Set<EventSubscriber> = new Set();

export const subscribeToAnalytics = (callback: EventSubscriber) => {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
};

export const getAnalyticsConfig = (): AnalyticsConfig => {
  try {
    return {
      ga4MeasurementId: localStorage.getItem(GA4_MEASUREMENT_ID_KEY) || 'G-N0L7Z1LM71',
      gtmContainerId: localStorage.getItem(GTM_CONTAINER_ID_KEY) || '',
      debugMode: true,
    };
  } catch (e) {
    return { ga4MeasurementId: 'G-N0L7Z1LM71', gtmContainerId: '', debugMode: true };
  }
};

export const saveAnalyticsConfig = (config: Partial<AnalyticsConfig>) => {
  if (config.ga4MeasurementId !== undefined) {
    localStorage.setItem(GA4_MEASUREMENT_ID_KEY, config.ga4MeasurementId);
  }
  if (config.gtmContainerId !== undefined) {
    localStorage.setItem(GTM_CONTAINER_ID_KEY, config.gtmContainerId);
  }
};

// Map Product to GA4Item
export const mapProductToGA4Item = (
  product: Product,
  index?: number,
  quantity: number = 1,
  variant?: string,
  listName?: string
): GA4Item => {
  return {
    item_id: product.id,
    item_name: product.name,
    item_brand: product.brand,
    item_category: product.category,
    item_category2: product.subcategory,
    price: product.price,
    quantity,
    currency: product.currency,
    ...(variant && { item_variant: variant }),
    ...(index !== undefined && { index }),
    ...(listName && { item_list_name: listName }),
    ...(product.originalPrice && product.originalPrice > product.price
      ? { discount: Number((product.originalPrice - product.price).toFixed(2)) }
      : {}),
  };
};

// Map CartItem to GA4Item
export const mapCartItemToGA4Item = (item: CartItem, index?: number): GA4Item => {
  return {
    item_id: item.product.id,
    item_name: item.product.name,
    item_brand: item.product.brand,
    item_category: item.product.category,
    item_category2: item.product.subcategory,
    item_variant: `${item.selectedColor.name} / ${item.selectedSize}`,
    price: item.product.price,
    quantity: item.quantity,
    currency: item.product.currency,
    ...(index !== undefined && { index }),
  };
};

// Core event dispatcher
export const pushToDataLayer = (payload: Omit<GA4EventPayload, 'timestamp'>) => {
  const fullPayload: GA4EventPayload = {
    event: payload.event,
    ...payload,
    timestamp: new Date().toISOString(),
  };

  // Ensure window.dataLayer exists
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(fullPayload);
    
    // Store in session log for Debugger
    try {
      const logs = JSON.parse(sessionStorage.getItem(ANALYTICS_LOGS_KEY) || '[]');
      logs.unshift(fullPayload);
      if (logs.length > 50) logs.pop();
      sessionStorage.setItem(ANALYTICS_LOGS_KEY, JSON.stringify(logs));
    } catch (e) {
      // Ignore storage errors
    }

    // Call gtag if initialized with real ID
    if (typeof window.gtag === 'function') {
      const { event, ecommerce, ...rest } = fullPayload;
      window.gtag('event', event, { ...ecommerce, ...rest });
    }
  }

  // Notify active debug subscribers
  subscribers.forEach((sub) => sub(fullPayload));

  // Console logging for verification
  if (process.env.NODE_ENV !== 'production') {
    console.groupCollapsed(`📊 [GA4/GTM Event]: ${payload.event}`);
    console.log('Payload:', fullPayload);
    console.groupEnd();
  }

  return fullPayload;
};

// Exported Helper Methods for GA4 Enhanced Ecommerce:

export const trackHeroCtaClick = (ctaLabel: string, destination: string) => {
  pushToDataLayer({
    event: 'hero_cta_click',
    cta_label: ctaLabel,
    destination,
  });
};

export const trackCategoryClick = (category: string) => {
  pushToDataLayer({
    event: 'category_click',
    category_name: category,
  });
};

export const trackViewItemList = (products: Product[], listName: string) => {
  pushToDataLayer({
    event: 'view_item_list',
    ecommerce: {
      item_list_name: listName,
      items: products.slice(0, 10).map((p, idx) => mapProductToGA4Item(p, idx, 1, undefined, listName)),
    },
  });
};

export const trackSelectItem = (product: Product, listName: string, index?: number) => {
  pushToDataLayer({
    event: 'select_item',
    ecommerce: {
      item_list_name: listName,
      items: [mapProductToGA4Item(product, index, 1, undefined, listName)],
    },
  });
};

export const trackViewItem = (product: Product, selectedColor?: string, selectedSize?: string) => {
  const variant = selectedColor && selectedSize ? `${selectedColor} / ${selectedSize}` : undefined;
  pushToDataLayer({
    event: 'view_item',
    ecommerce: {
      currency: product.currency,
      value: product.price,
      items: [mapProductToGA4Item(product, 0, 1, variant)],
    },
  });
};

export const trackQuickAdd = (product: Product, quantity: number = 1, color?: string, size?: string) => {
  const variant = color && size ? `${color} / ${size}` : undefined;
  pushToDataLayer({
    event: 'quick_add',
    ecommerce: {
      currency: product.currency,
      value: Number((product.price * quantity).toFixed(2)),
      items: [mapProductToGA4Item(product, 0, quantity, variant)],
    },
  });
};

export const trackAddToCart = (product: Product, quantity: number = 1, color?: string, size?: string) => {
  const variant = color && size ? `${color} / ${size}` : undefined;
  pushToDataLayer({
    event: 'add_to_cart',
    ecommerce: {
      currency: product.currency,
      value: Number((product.price * quantity).toFixed(2)),
      items: [mapProductToGA4Item(product, 0, quantity, variant)],
    },
  });
};

export const trackRemoveFromCart = (cartItem: CartItem) => {
  pushToDataLayer({
    event: 'remove_from_cart',
    ecommerce: {
      currency: cartItem.product.currency,
      value: Number((cartItem.product.price * cartItem.quantity).toFixed(2)),
      items: [mapCartItemToGA4Item(cartItem, 0)],
    },
  });
};

export const trackViewCart = (cartItems: CartItem[], total: number) => {
  pushToDataLayer({
    event: 'view_cart',
    ecommerce: {
      currency: 'USD',
      value: total,
      items: cartItems.map((item, idx) => mapCartItemToGA4Item(item, idx)),
    },
  });
};

export const trackBeginCheckout = (cartItems: CartItem[], total: number) => {
  pushToDataLayer({
    event: 'begin_checkout',
    ecommerce: {
      currency: 'USD',
      value: total,
      items: cartItems.map((item, idx) => mapCartItemToGA4Item(item, idx)),
    },
  });
};

export const trackAddShippingInfo = (shippingTier: string, total: number, cartItems: CartItem[]) => {
  pushToDataLayer({
    event: 'add_shipping_info',
    ecommerce: {
      currency: 'USD',
      value: total,
      shipping_tier: shippingTier,
      items: cartItems.map((item, idx) => mapCartItemToGA4Item(item, idx)),
    },
  });
};

export const trackAddPaymentInfo = (paymentType: string, total: number, cartItems: CartItem[]) => {
  pushToDataLayer({
    event: 'add_payment_info',
    ecommerce: {
      currency: 'USD',
      value: total,
      payment_type: paymentType,
      items: cartItems.map((item, idx) => mapCartItemToGA4Item(item, idx)),
    },
  });
};

export const trackPurchase = (order: Order) => {
  pushToDataLayer({
    event: 'purchase',
    ecommerce: {
      transaction_id: order.orderNumber,
      value: order.total,
      tax: order.estimatedTax,
      shipping: order.shippingCost,
      currency: order.currency,
      shipping_tier: order.shippingTier.name,
      payment_type: order.paymentMethod,
      items: order.items.map((item, idx) => mapCartItemToGA4Item(item, idx)),
    },
  });
};

export const trackSearch = (searchQuery: string, resultCount: number) => {
  pushToDataLayer({
    event: 'search',
    search_term: searchQuery,
    result_count: resultCount,
  });
};

export const trackWishlistToggle = (product: Product, added: boolean) => {
  pushToDataLayer({
    event: 'wishlist_toggle',
    action: added ? 'add' : 'remove',
    item_id: product.id,
    item_name: product.name,
  });
};

export const getSessionAnalyticsLogs = (): GA4EventPayload[] => {
  try {
    return JSON.parse(sessionStorage.getItem(ANALYTICS_LOGS_KEY) || '[]');
  } catch (e) {
    return [];
  }
};
