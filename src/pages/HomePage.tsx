import { ArrowRight, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORIES, HERO_BANNER_IMAGE } from '../data/products';
import { PageRoute, Product, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

interface HomePageProps {
  products: Product[];
  wishlistIds: string[];
  onNavigate: (page: PageRoute, options?: { category?: ProductCategory | 'All'; offersOnly?: boolean }) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function HomePage({
  products,
  wishlistIds,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: HomePageProps) {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 3);
  const saleProducts = products.filter((p) => p.onSale);

  return (
    <div className="animate-fade-in">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#f1f3f6]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:min-h-[540px] lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-5 lg:px-8 lg:py-20">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              New Season Collection
            </p>
            <h1
              className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl lg:text-[52px]"
              style={{ textWrap: 'balance' }}
            >
              Everyday objects, thoughtfully made.
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-600">
              Discover dependable audio, sculpted home lighting, weather-ready bags, and refined
              essentials crafted to last beyond the season.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop', { category: 'All', offersOnly: false })}
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-md bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Shop Collection
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop', { category: 'All', offersOnly: true })}
                className="inline-flex h-12 items-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-6 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
              >
                View Offers
              </button>
            </div>
          </div>

          <div className="relative min-h-[280px] sm:min-h-[380px] lg:col-span-7 lg:min-h-full">
            <img
              src={HERO_BANNER_IMAGE}
              alt="Curated ShopEase headphones, watch, gooseneck kettle, and ceramic vessel on stone table"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-right lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Subtle Trust Strip */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-neutral-100 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5 py-5 sm:pr-6">
            <Truck className="h-5 w-5 shrink-0 text-blue-700 stroke-[1.75]" />
            <div>
              <p className="text-sm font-semibold text-neutral-900">Free Shipping Over $75</p>
              <p className="text-xs text-neutral-500">Tracked delivery in 3–5 business days</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 py-5 sm:px-6">
            <RotateCcw className="h-5 w-5 shrink-0 text-blue-700 stroke-[1.75]" />
            <div>
              <p className="text-sm font-semibold text-neutral-900">30-Day Easy Returns</p>
              <p className="text-xs text-neutral-500">Simple exchanges and full refunds</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 py-5 sm:pl-6">
            <ShieldCheck className="h-5 w-5 shrink-0 text-blue-700 stroke-[1.75]" />
            <div>
              <p className="text-sm font-semibold text-neutral-900">2-Year Product Warranty</p>
              <p className="text-xs text-neutral-500">Coverage on audio and home gear</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              Popular Categories
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Browse by room, routine, or everyday carry.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'All', offersOnly: false })}
            className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-neutral-900 hover:text-blue-700 whitespace-nowrap"
          >
            All products
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => onNavigate('shop', { category: category.name, offersOnly: false })}
              className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 rounded-lg"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#f3f5f8]">
                <ProductVisual
                  name={category.name}
                  imageUrl={category.imageUrl}
                  illustrationKey={category.illustrationKey}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-neutral-900 group-hover:text-blue-700 transition-colors">
                  {category.name}
                </h3>
                <span className="tabular-nums text-xs text-neutral-400">
                  {category.count} items
                </span>
              </div>
              <p className="mt-0.5 text-sm text-neutral-500">{category.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Signature releases chosen for build quality and everyday comfort.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'All', offersOnly: false })}
            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-900 hover:text-blue-700 whitespace-nowrap"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-neutral-900 text-white lg:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-blue-300">
              Special Seasonal Offers
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Save up to $50 on selected home and audio favorites.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-300 sm:text-base">
              Enjoy marked-down pricing across {saleProducts.length} essentials, plus an extra 15%
              off your entire cart with promo code{' '}
              <span className="font-semibold text-white">SAVE15</span>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop', { category: 'All', offersOnly: true })}
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-md bg-blue-600 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Shop Special Offers
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-neutral-400">
                Free shipping on orders over $75
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px bg-neutral-800 lg:col-span-6">
            {saleProducts.slice(0, 2).map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className="group relative flex flex-col bg-neutral-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f3f5f8]">
                  <ProductVisual
                    name={product.name}
                    imageUrl={product.imageUrl}
                    illustrationKey={product.illustrationKey}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="truncate font-display text-sm font-semibold text-white">
                    {product.name}
                  </p>
                  <div className="mt-1 flex items-baseline gap-2 tabular-nums text-sm">
                    <span className="font-semibold text-blue-300">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-neutral-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Best-Selling Products */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              Best Sellers
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Our most-reviewed staples chosen by repeat customers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'All', offersOnly: false })}
            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-900 hover:text-blue-700 whitespace-nowrap"
          >
            Explore catalog
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
