import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { PageRoute, ProductCategory } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  searchQuery: string;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (page: PageRoute, options?: { category?: ProductCategory | 'All'; offersOnly?: boolean }) => void;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (query: string) => void;
  onOpenCartDrawer: () => void;
}

export function Navbar({
  currentPage,
  searchQuery,
  cartCount,
  wishlistCount,
  onNavigate,
  onSearchChange,
  onSearchSubmit,
  onOpenCartDrawer,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    page: PageRoute,
    options?: { category?: ProductCategory | 'All'; offersOnly?: boolean }
  ) => {
    setMobileMenuOpen(false);
    onNavigate(page, options);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSearchSubmit(searchQuery);
  };

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors border-b-2 py-1 ${
      active
        ? 'border-blue-700 text-neutral-900'
        : 'border-transparent text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Left: Mobile toggle + Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display whitespace-nowrap shrink-0 text-xl font-bold tracking-tight text-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
          >
            Shop<span className="text-blue-700">Ease</span>
          </button>
        </div>

        {/* Center: Primary navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('shop', { category: 'All', offersOnly: false })}
            className={navLinkClass(currentPage === 'shop' || currentPage === 'product')}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('shop', { category: 'Audio & Tech', offersOnly: false })}
            className={navLinkClass(false)}
          >
            Audio
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('shop', { category: 'Home & Living', offersOnly: false })}
            className={navLinkClass(false)}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('shop', { category: 'All', offersOnly: true })}
            className={navLinkClass(false)}
          >
            Offers
          </button>
        </nav>

        {/* Right: Search + Account, Wishlist, Cart icons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <form onSubmit={handleFormSubmit} className="relative hidden lg:block mr-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="h-9 w-56 rounded-md border border-neutral-200 bg-neutral-50 pl-9 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-700"
            />
          </form>

          <button
            type="button"
            onClick={() => handleNavClick('account')}
            aria-label="Account and orders"
            className={`flex h-10 w-10 items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              currentPage === 'account'
                ? 'bg-blue-50 text-blue-700'
                : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
            }`}
          >
            <User className="h-5 w-5 stroke-[1.8]" />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('wishlist')}
            aria-label={`Wishlist, ${wishlistCount} items`}
            className={`relative flex h-10 w-10 items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              currentPage === 'wishlist'
                ? 'bg-blue-50 text-blue-700'
                : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
            }`}
          >
            <Heart className="h-5 w-5 stroke-[1.8]" />
            {wishlistCount > 0 && (
              <span className="tabular-nums absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCartDrawer}
            aria-label={`Shopping cart, ${cartCount} items`}
            className={`relative flex h-10 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
              currentPage === 'cart' || currentPage === 'checkout'
                ? 'bg-blue-50 text-blue-700'
                : 'text-neutral-900 hover:bg-neutral-100'
            }`}
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.8]" />
            <span className="tabular-nums text-sm font-semibold">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-white md:hidden animate-fade-in">
          <div className="space-y-4 px-4 py-5">
            <form onSubmit={handleFormSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="h-11 w-full rounded-md border border-neutral-200 bg-neutral-50 pl-10 pr-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-700"
              />
            </form>

            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-neutral-100">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="py-3 text-left text-base font-medium text-neutral-900"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop', { category: 'All', offersOnly: false })}
                className="py-3 text-left text-base font-medium text-neutral-900"
              >
                Shop All Products
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop', { category: 'Audio & Tech', offersOnly: false })}
                className="py-3 text-left text-base font-medium text-neutral-700"
              >
                Audio & Tech
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop', { category: 'Home & Living', offersOnly: false })}
                className="py-3 text-left text-base font-medium text-neutral-700"
              >
                Home & Living
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop', { category: 'Fashion & Bags', offersOnly: false })}
                className="py-3 text-left text-base font-medium text-neutral-700"
              >
                Fashion & Bags
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop', { category: 'Daily Essentials', offersOnly: false })}
                className="py-3 text-left text-base font-medium text-neutral-700"
              >
                Daily Essentials
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop', { category: 'All', offersOnly: true })}
                className="py-3 text-left text-base font-medium text-blue-700"
              >
                Special Offers
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('cart')}
                className="py-3 text-left text-base font-medium text-neutral-900"
              >
                Shopping Cart ({cartCount})
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('wishlist')}
                className="py-3 text-left text-base font-medium text-neutral-900"
              >
                Wishlist ({wishlistCount})
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('account')}
                className="py-3 text-left text-base font-medium text-neutral-900"
              >
                Account & Order History
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
