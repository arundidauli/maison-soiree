export type PageRoute =
  | 'home'
  | 'shop-all'
  | 'couple-kits'
  | 'for-her'
  | 'for-him'
  | 'accessories'
  | 'build-kit'
  | 'product-detail'
  | 'wishlist'
  | 'bag'
  | 'checkout'
  | 'about'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'shipping'
  | 'terms';

export type ProductCategory = 'couple-kits' | 'for-her' | 'for-him' | 'accessories';

export type ExperienceTag =
  | 'Romantic Evenings'
  | 'Couple Comfort'
  | 'Fragrance & Sensory'
  | 'Sleepwear & Loungewear'
  | 'Gifts & Surprises'
  | 'Intimate Accessories';

export type CollectionName =
  | 'Couple Kits'
  | 'Satin & Sleepwear'
  | 'Lingerie & Swimwear'
  | 'Fragrances'
  | 'Candles & Ambience'
  | 'Couple Accessories'
  | 'Romantic Gifts';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory;
  collection: CollectionName;
  experienceTag: ExperienceTag;
  featuredKit?: boolean;
  badge?: string;
  images: string[];
  description: string;
  optionsLabel?: string;
  sizes: string[];
  colors: string[];
  details: string[];
  materials: string;
  care: string;
  shipping: string;
}

export interface KitSelectableItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  images: string[];
}

export interface KitBoxOption {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
}

export interface KitPackagingOption {
  id: string;
  name: string;
  price: number;
  desc: string;
}

export interface CustomKitSummary {
  box: string;
  itemCount: number;
  items: string[];
  packaging: string;
  note: string;
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
  isCustomKit?: boolean;
  customSummary?: CustomKitSummary;
}

export interface AddToCartInput {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  color?: string;
  quantity?: number;
  isCustomKit?: boolean;
  customSummary?: CustomKitSummary;
}

export interface CatalogFilter {
  category: 'all' | ProductCategory;
  collection: 'all' | CollectionName;
  experience: 'all' | ExperienceTag;
}

export interface Coupon {
  code: string;
  rate: number;
  label: string;
}

export interface BagTotals {
  subtotal: number;
  discountAmount: number;
  deliveryCharge: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  finalTotal: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  subtext?: string;
}

export type PaymentMethod = 'razorpay_upi' | 'razorpay_card' | 'razorpay_netbanking';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  deliveryNote: string;
}

export interface OrderPayload {
  orderId: string;
  currency: 'INR';
  amountInPaise: number;
  subtotal: number;
  discountAmount: number;
  deliveryCharge: number;
  totalAmount: number;
  couponCode: string | null;
  paymentGateway: string;
  method: PaymentMethod;
  discreetPackaging: true;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
}

export interface ExperienceCategory {
  id: ExperienceTag;
  title: string;
  desc: string;
  image: string;
}
