import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Product } from '../types';
import { FREE_SHIPPING_THRESHOLD, formatCurrency } from '../utils/storage';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onViewCart: () => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function CartDrawer({
  isOpen,
  cart,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onViewCart,
  onCheckout,
  onContinueShopping,
}: CartDrawerProps) {
  if (!isOpen) return null;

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
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        className="fixed inset-0 bg-neutral-900/40 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-semibold text-neutral-900">Your Cart</h2>
            <span className="tabular-nums text-sm text-neutral-500">
              ({enrichedItems.reduce((sum, item) => sum + item.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="flex h-9 w-9 items-center justify-center rounded-md text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {enrichedItems.length > 0 && (
          <div className="border-b border-neutral-100 bg-neutral-50 px-6 py-3">
            <p className="text-xs text-neutral-700">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-blue-700">
                  Your order qualifies for free standard shipping.
                </span>
              ) : (
                <>
                  Add <span className="tabular-nums font-semibold">{formatCurrency(remainingForFreeShipping)}</span> more
                  for free standard shipping.
                </>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className="h-full bg-blue-700 transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})`,
                }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {enrichedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-neutral-900">
                Your cart is empty
              </h3>
              <p className="mt-1 max-w-xs text-sm text-neutral-500">
                Explore our audio, home living, and everyday essentials to add items.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContinueShopping();
                }}
                className="mt-6 h-10 rounded-md bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Start shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {enrichedItems.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#f3f5f8]">
                    <ProductVisual
                      name={item.product.name}
                      imageUrl={item.product.imageUrl}
                      illustrationKey={item.product.illustrationKey}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-neutral-900">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-neutral-500">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-neutral-400 hover:text-neutral-900 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-md border border-neutral-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-neutral-600 hover:bg-neutral-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums w-8 text-center text-xs font-medium text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-neutral-600 hover:bg-neutral-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="tabular-nums text-sm font-semibold text-neutral-900">
                        {formatCurrency(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {enrichedItems.length > 0 && (
          <div className="border-t border-neutral-200 bg-white px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="tabular-nums text-base font-semibold text-neutral-900">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="text-xs text-neutral-500">
              Shipping, promo codes, and taxes are calculated in your cart and checkout.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewCart();
                }}
                className="h-11 rounded-md border border-neutral-300 bg-white text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
              >
                View Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="h-11 rounded-md bg-blue-700 text-sm font-medium text-white transition-colors hover:bg-blue-800"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
