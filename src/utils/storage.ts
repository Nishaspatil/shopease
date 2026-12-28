import { CartItem, CustomerInfo, Order } from '../types';

const KEYS = {
  cart: 'shopease_cart_v1',
  wishlist: 'shopease_wishlist_v1',
  orders: 'shopease_orders_v1',
  customer: 'shopease_customer_v1',
} as const;

export const DEFAULT_CUSTOMER: CustomerInfo = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'United States',
};

function safeParse<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSave<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function loadCart(): CartItem[] {
  const data = safeParse<CartItem[]>(KEYS.cart, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item) =>
      item &&
      typeof item.productId === 'string' &&
      typeof item.variantId === 'string' &&
      typeof item.quantity === 'number' &&
      item.quantity > 0
  );
}

export function saveCart(cart: CartItem[]): void {
  safeSave(KEYS.cart, cart);
}

export function loadWishlist(): string[] {
  const data = safeParse<string[]>(KEYS.wishlist, []);
  if (!Array.isArray(data)) return [];
  return data.filter((id) => typeof id === 'string');
}

export function saveWishlist(ids: string[]): void {
  safeSave(KEYS.wishlist, ids);
}

export function loadOrders(): Order[] {
  const data = safeParse<Order[]>(KEYS.orders, []);
  return Array.isArray(data) ? data : [];
}

export function saveOrders(orders: Order[]): void {
  safeSave(KEYS.orders, orders);
}

export function loadCustomer(): CustomerInfo {
  const data = safeParse<Partial<CustomerInfo>>(KEYS.customer, {});
  return { ...DEFAULT_CUSTOMER, ...data };
}

export function saveCustomer(customer: CustomerInfo): void {
  safeSave(KEYS.customer, customer);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_FEE = 8.99;
export const EXPRESS_SHIPPING_FEE = 14.99;
export const TAX_RATE = 0.08;

export const PROMO_CODES: Record<string, { discountRate: number; label: string }> = {
  SAVE15: { discountRate: 0.15, label: '15% off order subtotal' },
  WELCOME10: { discountRate: 0.1, label: '10% off welcome discount' },
};
