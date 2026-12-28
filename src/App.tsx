import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { PRODUCTS } from './data/products';
import {
  CartItem,
  CustomerInfo,
  Order,
  PageRoute,
  Product,
  ProductCategory,
  SortOption,
  SupportTopic,
} from './types';
import {
  loadCart,
  loadCustomer,
  loadOrders,
  loadWishlist,
  saveCart,
  saveCustomer,
  saveOrders,
  saveWishlist,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { InfoModal } from './components/InfoModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { AccountPage } from './pages/AccountPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCTS[0].id);

  // Catalog filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState(300);
  const [offersOnly, setOffersOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Persistent client-side state
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => loadWishlist());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [customer, setCustomer] = useState<CustomerInfo>(() => loadCustomer());
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  // UI overlays
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [supportTopic, setSupportTopic] = useState<SupportTopic | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Persist to localStorage
  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveWishlist(wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    saveCustomer(customer);
  }, [customer]);

  // Basic hash routing support for browser back/forward
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash || hash === 'home') {
        setCurrentPage('home');
      } else if (hash === 'shop') {
        setCurrentPage('shop');
      } else if (hash.startsWith('product/')) {
        const slug = hash.replace('product/', '');
        const match = PRODUCTS.find((p) => p.slug === slug);
        if (match) {
          setActiveProductId(match.id);
          setCurrentPage('product');
        }
      } else if (hash === 'cart' || hash === 'checkout' || hash === 'wishlist' || hash === 'account') {
        setCurrentPage(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigate = useCallback(
    (
      page: PageRoute,
      options?: {
        category?: ProductCategory | 'All';
        offersOnly?: boolean;
        productSlug?: string;
      }
    ) => {
      if (options?.category !== undefined) setSelectedCategory(options.category);
      if (options?.offersOnly !== undefined) setOffersOnly(options.offersOnly);
      setCurrentPage(page);

      const nextHash =
        page === 'product' && options?.productSlug
          ? `#/product/${options.productSlug}`
          : page === 'home'
            ? '#/'
            : `#/${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleSelectProduct = useCallback(
    (product: Product) => {
      setActiveProductId(product.id);
      navigate('product', { productSlug: product.slug });
    },
    [navigate]
  );

  const handleAddToCart = useCallback(
    (product: Product, variantId?: string, quantity = 1) => {
      const resolvedVariant =
        product.variants.find((v) => v.id === variantId) ?? product.variants[0];
      const finalVariantId = resolvedVariant?.id ?? 'default';
      const finalVariantLabel = resolvedVariant?.label ?? 'Standard';

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === finalVariantId
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: finalVariantId,
            variantLabel: finalVariantLabel,
            quantity,
          },
        ];
      });

      showToast(`Added ${product.name} to cart.`);
    },
    [showToast]
  );

  const handleUpdateCartQuantity = useCallback(
    (productId: string, variantId: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) => {
            if (item.productId !== productId || item.variantId !== variantId) return item;
            return { ...item, quantity: item.quantity + delta };
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveCartItem = useCallback(
    (productId: string, variantId: string) => {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
      );
      showToast('Item removed from cart.');
    },
    [showToast]
  );

  const handleClearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
    showToast('Shopping cart cleared.');
  }, [showToast]);

  const handleToggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(product ? `Removed ${product.name} from wishlist.` : 'Removed from wishlist.');
          return prev.filter((id) => id !== productId);
        }
        showToast(product ? `Saved ${product.name} to wishlist.` : 'Saved to wishlist.');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleSearchSubmit = useCallback(
    (query: string) => {
      setSearchQuery(query);
      setOffersOnly(false);
      navigate('shop', { category: 'All', offersOnly: false });
    },
    [navigate]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(300);
    setOffersOnly(false);
    setSortBy('featured');
  }, []);

  const handlePlaceOrder = useCallback(
    (order: Order, updatedCustomer: CustomerInfo) => {
      setOrders((prev) => [order, ...prev]);
      setCustomer(updatedCustomer);
      setCart([]);
      setAppliedPromo(null);
      showToast(`Order #${order.id} placed successfully.`);
    },
    [showToast]
  );

  const handleClearOrders = useCallback(() => {
    setOrders([]);
    showToast('Order history cleared.');
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeProduct =
    PRODUCTS.find((p) => p.id === activeProductId) ?? PRODUCTS[0];

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Navbar
        currentPage={currentPage}
        searchQuery={searchQuery}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onNavigate={navigate}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onOpenCartDrawer={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(product) => handleAddToCart(product)}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentPage === 'shop' && (
          <CatalogPage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            maxPrice={maxPrice}
            offersOnly={offersOnly}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onMaxPriceChange={setMaxPrice}
            onOffersToggle={setOffersOnly}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(product) => handleAddToCart(product)}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentPage === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={PRODUCTS}
            wishlistIds={wishlistIds}
            onBackToShop={() => navigate('shop')}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            products={PRODUCTS}
            appliedPromo={appliedPromo}
            onApplyPromo={setAppliedPromo}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onContinueShopping={() => navigate('shop')}
            onProceedToCheckout={() => navigate('checkout')}
            onSelectProduct={handleSelectProduct}
            onNotify={showToast}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            cart={cart}
            products={PRODUCTS}
            appliedPromo={appliedPromo}
            initialCustomer={customer}
            onPlaceOrder={handlePlaceOrder}
            onBackToCart={() => navigate('cart')}
            onContinueShopping={() => navigate('shop')}
            onViewOrders={() => navigate('account')}
          />
        )}

        {currentPage === 'wishlist' && (
          <WishlistPage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onSelectProduct={handleSelectProduct}
            onAddToCart={(product) => handleAddToCart(product)}
            onToggleWishlist={handleToggleWishlist}
            onBrowseShop={() => navigate('shop')}
          />
        )}

        {currentPage === 'account' && (
          <AccountPage
            customer={customer}
            orders={orders}
            onSaveCustomer={setCustomer}
            onClearOrders={handleClearOrders}
            onBrowseShop={() => navigate('shop')}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenSupport={(topic) => setSupportTopic(topic)}
        onNotify={showToast}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        cart={cart}
        products={PRODUCTS}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onViewCart={() => navigate('cart')}
        onCheckout={() => navigate('checkout')}
        onContinueShopping={() => navigate('shop')}
      />

      <InfoModal topic={supportTopic} onClose={() => setSupportTopic(null)} />

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg animate-fade-in-up"
        >
          <Check className="h-4 w-4 text-blue-400 shrink-0" />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
