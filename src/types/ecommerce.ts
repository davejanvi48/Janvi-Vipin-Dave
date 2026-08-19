export type ProductCategory = 
  | 'all'
  | 'apparel'
  | 'drinkware'
  | 'bags'
  | 'stationery'
  | 'gifts'
  | 'collections';

export type CollectionName = 
  | 'Chrome Dino 404'
  | 'Google Cloud Next'
  | 'Android 15'
  | 'Mountain View Heritage'
  | 'Google Colors';

export type ProductBadge = 
  | 'Best Seller'
  | 'New Arrival'
  | 'Limited Edition'
  | 'Eco-Friendly'
  | 'Staff Pick'
  | 'Sale';

export interface ColorVariant {
  name: string;
  hex: string;
  image: string;
  sku: string;
}

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | 'One Size';

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  subcategory: string;
  brand: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  badge?: ProductBadge;
  description: string;
  details: string[];
  features: string[];
  materials?: string;
  colors: ColorVariant[];
  sizes: ProductSize[];
  images: string[];
  lifestyleImages?: string[];
  inStock: boolean;
  stockCount: number;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isGiftPick?: boolean;
  giftPriceTier?: 'under-25' | '25-50' | '50-plus';
  collection?: CollectionName;
  sustainabilityTag?: string;
}

export interface CartItem {
  id: string; // Unique cart item ID (productId + color + size)
  product: Product;
  selectedColor: ColorVariant;
  selectedSize: ProductSize;
  quantity: number;
  addedAt: number;
}

export interface WishlistItem {
  productId: string;
  addedAt: number;
}

export type PersonalizationState = 'new' | 'returning' | 'viewing';

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type ShippingTierId = 'standard' | 'express' | 'overnight';

export interface ShippingTier {
  id: ShippingTierId;
  name: string;
  estimate: string;
  price: number;
  description: string;
}

export type PaymentMethodType = 'google_pay' | 'credit_card' | 'paypal' | 'apple_pay';

export interface PaymentDetails {
  method: PaymentMethodType;
  cardNumber?: string;
  cardExp?: string;
  cardCvc?: string;
  cardName?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  shippingTier: ShippingTier;
  paymentMethod: PaymentMethodType;
  subtotal: number;
  discount: number;
  shippingCost: number;
  estimatedTax: number;
  total: number;
  currency: string;
  createdAt: string;
  estimatedDeliveryDate: string;
  status: 'processing' | 'confirmed' | 'shipped';
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend?: number;
  description: string;
}

// GA4 Enhanced Ecommerce Types
export interface GA4Item {
  item_id: string;
  item_name: string;
  affiliation?: string;
  coupon?: string;
  currency: string;
  discount?: number;
  index?: number;
  item_brand: string;
  item_category: string;
  item_category2?: string;
  item_category3?: string;
  item_category4?: string;
  item_category5?: string;
  item_list_id?: string;
  item_list_name?: string;
  item_variant?: string;
  location_id?: string;
  price: number;
  quantity?: number;
}

export interface GA4EventPayload {
  event: string;
  ecommerce?: {
    currency?: string;
    value?: number;
    coupon?: string;
    shipping_tier?: string;
    payment_type?: string;
    item_list_id?: string;
    item_list_name?: string;
    transaction_id?: string;
    tax?: number;
    shipping?: number;
    items?: GA4Item[];
    [key: string]: any;
  };
  [key: string]: any;
  timestamp: string;
}
