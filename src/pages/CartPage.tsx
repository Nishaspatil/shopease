import { useState } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { CartItem, Product } from '../types';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  TAX_RATE,
  formatCurrency,
} from '../utils/storage';
import { ProductVisual } from '../components/ProductVisual';

interface CartPageProps {
  cart: CartItem[];
  products: Product[];
  appliedPromo: string | null;
  onApplyPromo: (code: string | null) => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onContinueShopping: () => void;
  onProceedToCheckout: () => void;
  onSelectProduct: (product: Product) => void;
  onNotify: (message: string) => void;
}

export function CartPage({
  cart,
  products,
  appliedPromo,
  onApplyPromo,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
  onProceedToCheckout,
  onSelectProduct,
  onNotify,
}: CartPageProps) {
  const [promoInput, setPromoInput] = useState(appliedPromo ?? '');

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean) as Array<CartItem & { product: Product }>;

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const promoMeta = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const discount = promoMeta ? subtotal * promoMeta.discountRate : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    enrichedItems.length === 0
      ? 0
      : discountedSubtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
  const tax = discountedSubtotal * TAX_RATE;
  const total = discountedSubtotal + shipping + tax;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      onApplyPromo(null);
      return;
    }
    if (PROMO_CODES[code]) {
      onApplyPromo(code);
      onNotify(`Promo code ${code} applied (${PROMO_CODES[code].label}).`);
    } else {
      onNotify('Invalid code. Try SAVE15 or WELCOME10.');
    }
  };

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8 animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-neutral-900">
          Your shopping cart is empty
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-500">
          Looks like you have not added any items yet. Explore our latest audio, lighting, bags,
          and daily essentials.
        </p>
        <button
          type="button"
          onClick={onContinueShopping}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <div className="flex flex-col gap-3 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-neutral-500 tabular-nums">
            {enrichedItems.reduce((sum, item) => sum + item.quantity, 0)} items saved in your cart
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onContinueShopping}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </button>
          <button
            type="button"
            onClick={onClearCart}
            className="text-sm font-medium text-neutral-500 hover:text-neutral-900"
          >
            Clear cart
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Line Items */}
        <div className="lg:col-span-8">
          <div className="mb-6 rounded-lg border border-neutral-200 bg-[#f8f9fb] px-4 py-3">
            <p className="text-xs text-neutral-700">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-blue-700">
                  Your order qualifies for free standard shipping.
                </span>
              ) : (
                <>
                  Add <span className="tabular-nums font-semibold">{formatCurrency(remainingForFreeShipping)}</span>{' '}
                  more to unlock free standard shipping.
                </>
              )}
            </p>
          </div>

          <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {enrichedItems.map((item) => (
              <li
                key={`${item.productId}-${item.variantId}`}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-6"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item.product)}
                  className="h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-[#f3f5f8] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  <ProductVisual
                    name={item.product.name}
                    imageUrl={item.product.imageUrl}
                    illustrationKey={item.product.illustrationKey}
                    className="h-full w-full"
                  />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-neutral-500">{item.product.category}</p>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.product)}
                        className="mt-0.5 text-left font-display text-base font-semibold text-neutral-900 hover:text-blue-700"
                      >
                        {item.product.name}
                      </button>
                      <p className="mt-0.5 text-xs text-neutral-500">Finish: {item.variantLabel}</p>
                    </div>
                    <p className="tabular-nums text-base font-semibold text-neutral-900">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-9 items-center rounded-md border border-neutral-300 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                          aria-label={`Decrease quantity for ${item.product.name}`}
                          className="flex h-full w-9 items-center justify-center text-neutral-700 hover:bg-neutral-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums w-10 text-center text-sm font-medium text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                          aria-label={`Increase quantity for ${item.product.name}`}
                          className="flex h-full w-9 items-center justify-center text-neutral-700 hover:bg-neutral-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="tabular-nums text-xs text-neutral-500">
                        {formatCurrency(item.product.price)} each
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId, item.variantId)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Summary Column */}
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-neutral-200 bg-[#f8f9fb] p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-lg font-semibold text-neutral-900">Order Summary</h2>

            <form onSubmit={handleApplyPromo} className="mt-5">
              <label htmlFor="promo-code" className="text-xs font-medium text-neutral-600">
                Promo code (try SAVE15)
              </label>
              <div className="mt-1.5 flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="SAVE15"
                    className="h-10 w-full rounded-md border border-neutral-200 bg-white pl-8 pr-3 text-sm uppercase text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 whitespace-nowrap rounded-md border border-neutral-300 bg-white px-4 text-sm font-medium text-neutral-900 hover:bg-neutral-100"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && promoMeta && (
                <div className="mt-2 flex items-center justify-between text-xs text-blue-700">
                  <span>{appliedPromo} applied ({promoMeta.label})</span>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPromo(null);
                      setPromoInput('');
                    }}
                    className="underline hover:text-blue-900"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <dl className="mt-6 space-y-3 border-t border-neutral-200 pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-neutral-600">Subtotal</dt>
                <dd className="tabular-nums font-medium text-neutral-900">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-blue-700">
                  <dt>Discount ({appliedPromo})</dt>
                  <dd className="tabular-nums font-medium">-{formatCurrency(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-neutral-600">Shipping</dt>
                <dd className="tabular-nums font-medium text-neutral-900">
                  {shipping === 0 ? 'Free' : formatCurrency(shipping)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-600">Estimated Tax (8%)</dt>
                <dd className="tabular-nums font-medium text-neutral-900">{formatCurrency(tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-4 text-base">
                <dt className="font-semibold text-neutral-900">Total</dt>
                <dd className="tabular-nums font-display text-lg font-bold text-neutral-900">
                  {formatCurrency(total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-blue-700 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onContinueShopping}
              className="mt-3 h-10 w-full rounded-md border border-neutral-200 bg-white text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
