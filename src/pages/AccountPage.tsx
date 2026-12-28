import { useState } from 'react';
import { Package, Trash2 } from 'lucide-react';
import { CustomerInfo, Order } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductVisual } from '../components/ProductVisual';

interface AccountPageProps {
  customer: CustomerInfo;
  orders: Order[];
  onSaveCustomer: (customer: CustomerInfo) => void;
  onClearOrders: () => void;
  onBrowseShop: () => void;
  onNotify: (message: string) => void;
}

export function AccountPage({
  customer,
  orders,
  onSaveCustomer,
  onClearOrders,
  onBrowseShop,
  onNotify,
}: AccountPageProps) {
  const [form, setForm] = useState<CustomerInfo>(customer);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCustomer(form);
    onNotify('Delivery profile saved for faster checkout.');
  };

  const inputClass =
    'mt-1.5 h-10 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <div className="border-b border-neutral-200 pb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900">
          Account & Orders
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Manage your saved delivery details and review demo orders stored locally in your browser.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Saved Profile */}
        <section className="lg:col-span-5">
          <div className="rounded-xl border border-neutral-200 bg-[#f8f9fb] p-6">
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              Saved Delivery Profile
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Automatically pre-fills your checkout form.
            </p>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label htmlFor="acc-name" className="text-sm font-medium text-neutral-700">
                  Full name
                </label>
                <input
                  id="acc-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Alex Rivera"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="acc-email" className="text-sm font-medium text-neutral-700">
                  Email
                </label>
                <input
                  id="acc-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="acc-phone" className="text-sm font-medium text-neutral-700">
                  Phone
                </label>
                <input
                  id="acc-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (555) 234-5678"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="acc-address" className="text-sm font-medium text-neutral-700">
                  Street address
                </label>
                <input
                  id="acc-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="742 Evergreen Terrace"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label htmlFor="acc-city" className="text-sm font-medium text-neutral-700">
                    City
                  </label>
                  <input
                    id="acc-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="col-span-1">
                  <label htmlFor="acc-state" className="text-sm font-medium text-neutral-700">
                    State
                  </label>
                  <input
                    id="acc-state"
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="col-span-1">
                  <label htmlFor="acc-zip" className="text-sm font-medium text-neutral-700">
                    Zip
                  </label>
                  <input
                    id="acc-zip"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 h-10 w-full rounded-md bg-neutral-900 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                Save Details
              </button>
            </form>
          </div>
        </section>

        {/* Order History */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-semibold text-neutral-900">
              Order History ({orders.length})
            </h2>
            {orders.length > 0 && (
              <button
                type="button"
                onClick={onClearOrders}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear history
              </button>
            )}
          </div>

          {orders.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                <Package className="h-5 w-5" />
              </div>
              <p className="mt-4 font-display text-base font-semibold text-neutral-900">
                No orders yet
              </p>
              <p className="mt-1 max-w-xs text-sm text-neutral-500">
                Demo orders placed at checkout will appear here with full itemized receipts.
              </p>
              <button
                type="button"
                onClick={onBrowseShop}
                className="mt-6 h-10 rounded-md bg-neutral-900 px-5 text-sm font-medium text-white hover:bg-blue-700"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-5">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-4">
                    <div>
                      <p className="font-display text-base font-semibold text-neutral-900 tabular-nums">
                        Order #{order.id}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {new Date(order.placedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        · {order.status}
                      </p>
                    </div>
                    <p className="tabular-nums font-display text-lg font-semibold text-neutral-900">
                      {formatCurrency(order.total)}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {order.items.map((item) => (
                      <li
                        key={`${order.id}-${item.productId}-${item.variantLabel}`}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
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
                        <span className="tabular-nums text-sm text-neutral-700">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
