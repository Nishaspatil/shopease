import { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Lock, Truck } from 'lucide-react';
import { CartItem, CustomerInfo, Order, Product, ShippingMethod } from '../types';
import {
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  TAX_RATE,
  formatCurrency,
} from '../utils/storage';
import { ProductVisual } from '../components/ProductVisual';

interface CheckoutPageProps {
  cart: CartItem[];
  products: Product[];
  appliedPromo: string | null;
  initialCustomer: CustomerInfo;
  onPlaceOrder: (order: Order, updatedCustomer: CustomerInfo) => void;
  onBackToCart: () => void;
  onContinueShopping: () => void;
  onViewOrders: () => void;
}

export function CheckoutPage({
  cart,
  products,
  appliedPromo,
  initialCustomer,
  onPlaceOrder,
  onBackToCart,
  onContinueShopping,
  onViewOrders,
}: CheckoutPageProps) {
  const [customer, setCustomer] = useState<CustomerInfo>(initialCustomer);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('standard');
  const [paymentChoice, setPaymentChoice] = useState<'cod' | 'demo-card'>('cod');
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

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
  const standardFee =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const shippingFee = shippingMethod === 'express' ? EXPRESS_SHIPPING_FEE : standardFee;
  const tax = discountedSubtotal * TAX_RATE;
  const total = discountedSubtotal + shippingFee + tax;

  const updateField = (field: keyof CustomerInfo, value: string) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CustomerInfo, string>> = {};
    if (!customer.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!customer.email.trim() || !customer.email.includes('@')) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!customer.phone.trim()) nextErrors.phone = 'Please enter a contact phone number.';
    if (!customer.address.trim()) nextErrors.address = 'Please enter your street address.';
    if (!customer.city.trim()) nextErrors.city = 'City is required.';
    if (!customer.state.trim()) nextErrors.state = 'State or region is required.';
    if (!customer.postalCode.trim()) nextErrors.postalCode = 'Postal code is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (enrichedItems.length === 0) return;
    if (!validate()) return;

    const orderNumber = `SE-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: orderNumber,
      placedAt: new Date().toISOString(),
      customer: { ...customer },
      shippingMethod,
      paymentLabel:
        paymentChoice === 'cod'
          ? 'Cash on Delivery (Demo Order)'
          : 'Demo Card — No Payment Charged',
      items: enrichedItems.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        category: item.product.category,
        variantLabel: item.variantLabel,
        unitPrice: item.product.price,
        quantity: item.quantity,
        imageUrl: item.product.imageUrl,
        illustrationKey: item.product.illustrationKey,
      })),
      subtotal,
      discount,
      promoCode: appliedPromo ?? undefined,
      shippingFee,
      tax,
      total,
      status: 'Confirmed — Preparing Shipment',
    };

    setCompletedOrder(newOrder);
    onPlaceOrder(newOrder, customer);
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8 animate-fade-in-up">
        <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-10">
          <div className="flex items-center gap-3 text-blue-700">
            <CheckCircle2 className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide">Demo Order Placed</p>
              <h1 className="font-display text-2xl font-bold text-neutral-900">
                Order #{completedOrder.id} Confirmed
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-neutral-600">
            Thank you, <span className="font-medium text-neutral-900">{completedOrder.customer.fullName}</span>.
            Your simulated order confirmation is saved locally in your browser. No real payment was
            processed.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-lg bg-[#f8f9fb] p-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-neutral-500">Delivering to</p>
              <p className="mt-1 font-medium text-neutral-900">
                {completedOrder.customer.address}
                {completedOrder.customer.apartment ? `, ${completedOrder.customer.apartment}` : ''}
              </p>
              <p className="text-neutral-600">
                {completedOrder.customer.city}, {completedOrder.customer.state}{' '}
                {completedOrder.customer.postalCode}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-500">Payment & Shipping</p>
              <p className="mt-1 font-medium text-neutral-900">{completedOrder.paymentLabel}</p>
              <p className="text-neutral-600">
                {completedOrder.shippingMethod === 'express'
                  ? 'Express Courier (1–2 days)'
                  : 'Standard Delivery (3–5 days)'}
              </p>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-neutral-100 border-t border-b border-neutral-200">
            {completedOrder.items.map((item) => (
              <li key={`${item.productId}-${item.variantLabel}`} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-12 w-14 shrink-0 overflow-hidden rounded bg-[#f3f5f8]">
                    <ProductVisual
                      name={item.name}
                      imageUrl={item.imageUrl}
                      illustrationKey={item.illustrationKey}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-neutral-900">{item.name}</p>
                    <p className="text-xs text-neutral-500 tabular-nums">
                      {item.variantLabel} · Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums font-medium text-neutral-900">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrency(completedOrder.subtotal)}</span>
            </div>
            {completedOrder.discount > 0 && (
              <div className="flex justify-between text-blue-700">
                <span>Discount ({completedOrder.promoCode})</span>
                <span className="tabular-nums">-{formatCurrency(completedOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>Shipping</span>
              <span className="tabular-nums">
                {completedOrder.shippingFee === 0 ? 'Free' : formatCurrency(completedOrder.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Tax</span>
              <span className="tabular-nums">{formatCurrency(completedOrder.tax)}</span>
            </div>
            <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-semibold text-neutral-900">
              <span>Total</span>
              <span className="tabular-nums font-display">{formatCurrency(completedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onContinueShopping}
              className="h-11 flex-1 rounded-md bg-neutral-900 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={onViewOrders}
              className="h-11 flex-1 rounded-md border border-neutral-300 bg-white text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
            >
              View Order History
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center animate-fade-in">
        <h1 className="font-display text-2xl font-bold text-neutral-900">No items to check out</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Add products to your cart before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={onContinueShopping}
          className="mt-6 h-10 rounded-md bg-neutral-900 px-5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const inputClass = (hasError?: boolean) =>
    `mt-1.5 h-11 w-full rounded-md border bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
        : 'border-neutral-200 focus:border-blue-700 focus:ring-blue-700'
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-neutral-200 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToCart}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to cart
          </button>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900">
            Checkout
          </h1>
        </div>
        <div className="hidden items-center gap-1.5 text-xs text-neutral-500 sm:flex">
          <Lock className="h-3.5 w-3.5" />
          Demo checkout — no real charges
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Form Fields */}
        <div className="space-y-10 lg:col-span-7">
          {/* Customer Information */}
          <section>
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              1. Customer Information
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="text-sm font-medium text-neutral-700">
                  Full name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Alex Rivera"
                  className={inputClass(Boolean(errors.fullName))}
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium text-neutral-700">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="alex@example.com"
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="text-sm font-medium text-neutral-700">
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className={inputClass(Boolean(errors.phone))}
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
            </div>
          </section>

          {/* Delivery Address */}
          <section className="border-t border-neutral-200 pt-8">
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              2. Delivery Address
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="address" className="text-sm font-medium text-neutral-700">
                  Street address
                </label>
                <input
                  id="address"
                  type="text"
                  value={customer.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="742 Evergreen Terrace"
                  className={inputClass(Boolean(errors.address))}
                />
                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="apartment" className="text-sm font-medium text-neutral-700">
                  Apartment, suite, etc. (optional)
                </label>
                <input
                  id="apartment"
                  type="text"
                  value={customer.apartment}
                  onChange={(e) => updateField('apartment', e.target.value)}
                  placeholder="Apt 4B"
                  className={inputClass()}
                />
              </div>

              <div>
                <label htmlFor="city" className="text-sm font-medium text-neutral-700">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  value={customer.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Portland"
                  className={inputClass(Boolean(errors.city))}
                />
                {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="state" className="text-sm font-medium text-neutral-700">
                    State
                  </label>
                  <input
                    id="state"
                    type="text"
                    value={customer.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    placeholder="OR"
                    className={inputClass(Boolean(errors.state))}
                  />
                  {errors.state && <p className="mt-1 text-xs text-red-600">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="postalCode" className="text-sm font-medium text-neutral-700">
                    Postal code
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    value={customer.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    placeholder="97209"
                    className={inputClass(Boolean(errors.postalCode))}
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Delivery Method */}
          <section className="border-t border-neutral-200 pt-8">
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              3. Shipping Method
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setShippingMethod('standard')}
                className={`flex items-start justify-between rounded-lg border p-4 text-left transition-colors ${
                  shippingMethod === 'standard'
                    ? 'border-blue-700 bg-blue-50/40'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Standard Delivery</p>
                  <p className="mt-0.5 text-xs text-neutral-500">3–5 business days</p>
                </div>
                <span className="tabular-nums text-sm font-semibold text-neutral-900">
                  {standardFee === 0 ? 'Free' : formatCurrency(standardFee)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShippingMethod('express')}
                className={`flex items-start justify-between rounded-lg border p-4 text-left transition-colors ${
                  shippingMethod === 'express'
                    ? 'border-blue-700 bg-blue-50/40'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Express Courier</p>
                  <p className="mt-0.5 text-xs text-neutral-500">1–2 business days</p>
                </div>
                <span className="tabular-nums text-sm font-semibold text-neutral-900">
                  {formatCurrency(EXPRESS_SHIPPING_FEE)}
                </span>
              </button>
            </div>
          </section>

          {/* Demo Payment Selection */}
          <section className="border-t border-neutral-200 pt-8">
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              4. Demo Order Method
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              This is a demonstration storefront. No real payment details are requested or charged.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentChoice('cod')}
                className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                  paymentChoice === 'cod'
                    ? 'border-blue-700 bg-blue-50/40'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <Truck className="h-5 w-5 shrink-0 text-neutral-700" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Cash on Delivery</p>
                  <p className="text-xs text-neutral-500">Simulated pay upon arrival</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentChoice('demo-card')}
                className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                  paymentChoice === 'demo-card'
                    ? 'border-blue-700 bg-blue-50/40'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <CreditCard className="h-5 w-5 shrink-0 text-neutral-700" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Demo Card Preview</p>
                  <p className="text-xs text-neutral-500">Instant confirmation, no charge</p>
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-5">
          <div className="rounded-xl border border-neutral-200 bg-[#f8f9fb] p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-lg font-semibold text-neutral-900">Order Summary</h2>

            <ul className="mt-5 max-h-80 divide-y divide-neutral-200 overflow-y-auto pr-1">
              {enrichedItems.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-md bg-[#f3f5f8]">
                      <ProductVisual
                        name={item.product.name}
                        imageUrl={item.product.imageUrl}
                        illustrationKey={item.product.illustrationKey}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-neutral-900">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-neutral-500 tabular-nums">
                        {item.variantLabel} · Qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums shrink-0 text-sm font-medium text-neutral-900">
                    {formatCurrency(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-neutral-200 pt-5 text-sm">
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
                <dt className="text-neutral-600">
                  Shipping ({shippingMethod === 'express' ? 'Express' : 'Standard'})
                </dt>
                <dd className="tabular-nums font-medium text-neutral-900">
                  {shippingFee === 0 ? 'Free' : formatCurrency(shippingFee)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-neutral-600">Estimated Tax (8%)</dt>
                <dd className="tabular-nums font-medium text-neutral-900">{formatCurrency(tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-4 text-base">
                <dt className="font-semibold text-neutral-900">Total</dt>
                <dd className="tabular-nums font-display text-xl font-bold text-neutral-900">
                  {formatCurrency(total)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-md bg-blue-700 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Place Demo Order · {formatCurrency(total)}
            </button>

            <p className="mt-3 text-center text-xs text-neutral-500">
              No payment card needed. Orders are recorded in Account → Order History.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
