export type ProductCategory =
  | 'Audio & Tech'
  | 'Home & Living'
  | 'Fashion & Bags'
  | 'Daily Essentials';

export type VisualIllustrationKey =
  | 'speaker'
  | 'keyboard'
  | 'pourover'
  | 'sunglasses'
  | 'tumbler'
  | 'washset'
  | 'throw';

export interface ProductVariant {
  id: string;
  label: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
  imageUrl?: string;
  illustrationKey?: VisualIllustrationKey;
  variants: ProductVariant[];
  stock: number;
  featured?: boolean;
  bestseller?: boolean;
  onSale?: boolean;
  tag?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  apartment: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type ShippingMethod = 'standard' | 'express';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  category: ProductCategory;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  illustrationKey?: VisualIllustrationKey;
}

export interface Order {
  id: string;
  placedAt: string;
  customer: CustomerInfo;
  shippingMethod: ShippingMethod;
  paymentLabel: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingFee: number;
  tax: number;
  total: number;
  status: 'Confirmed — Preparing Shipment';
}

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'wishlist'
  | 'account';

export type SupportTopic =
  | 'about'
  | 'shipping'
  | 'returns'
  | 'faq'
  | 'privacy'
  | 'contact';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';
