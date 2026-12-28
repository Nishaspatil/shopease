import { useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Product, ProductCategory, SortOption } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CatalogPageProps {
  products: Product[];
  wishlistIds: string[];
  searchQuery: string;
  selectedCategory: ProductCategory | 'All';
  maxPrice: number;
  offersOnly: boolean;
  sortBy: SortOption;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: ProductCategory | 'All') => void;
  onMaxPriceChange: (price: number) => void;
  onOffersToggle: (value: boolean) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const CATEGORY_OPTIONS: Array<ProductCategory | 'All'> = [
  'All',
  'Audio & Tech',
  'Home & Living',
  'Fashion & Bags',
  'Daily Essentials',
];

const PRICE_PRESETS = [
  { label: 'Any price', value: 300 },
  { label: 'Under $75', value: 75 },
  { label: 'Under $150', value: 150 },
  { label: 'Under $200', value: 200 },
];

export function CatalogPage({
  products,
  wishlistIds,
  searchQuery,
  selectedCategory,
  maxPrice,
  offersOnly,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onMaxPriceChange,
  onOffersToggle,
  onSortChange,
  onResetFilters,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: CatalogPageProps) {
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (offersOnly && !product.onSale) return false;
      if (product.price > maxPrice) return false;
      if (
        query &&
        !product.name.toLowerCase().includes(query) &&
        !product.category.toLowerCase().includes(query) &&
        !product.shortDescription.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating-desc':
        return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      case 'featured':
      default:
        return [...list].sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
        );
    }
  }, [products, searchQuery, selectedCategory, maxPrice, offersOnly, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' || maxPrice < 300 || offersOnly || searchQuery.trim().length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      {/* Page Header */}
      <div className="border-b border-neutral-200 pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900">
              {offersOnly
                ? 'Special Offers'
                : selectedCategory === 'All'
                  ? 'All Products'
                  : selectedCategory}
            </h1>
            <p className="mt-1.5 text-sm text-neutral-500">
              Showing <span className="tabular-nums font-medium text-neutral-900">{filteredProducts.length}</span>{' '}
              of <span className="tabular-nums">{products.length}</span> curated items
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by name..."
                aria-label="Search products by name"
                className="h-10 w-full rounded-md border border-neutral-200 bg-white pl-9 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700 sm:w-56"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-medium text-neutral-500 whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-10 rounded-md border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="mt-6 flex flex-col gap-5 border-b border-neutral-100 pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
          {CATEGORY_OPTIONS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`h-9 whitespace-nowrap shrink-0 rounded-md px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Price & Offers Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-neutral-400" />
            <label htmlFor="price-filter" className="text-xs font-medium text-neutral-600 whitespace-nowrap">
              Max price:
            </label>
            <select
              id="price-filter"
              value={PRICE_PRESETS.some((p) => p.value === maxPrice) ? maxPrice : 'custom'}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (!Number.isNaN(val)) onMaxPriceChange(val);
              }}
              className="h-9 rounded-md border border-neutral-200 bg-white px-2.5 text-sm text-neutral-900 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700"
            >
              {PRICE_PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
              {!PRICE_PRESETS.some((p) => p.value === maxPrice) && (
                <option value="custom">Under ${maxPrice}</option>
              )}
            </select>
          </div>

          <label className="inline-flex h-9 cursor-pointer items-center gap-2 text-sm text-neutral-700 select-none">
            <input
              type="checkbox"
              checked={offersOnly}
              onChange={(e) => onOffersToggle(e.target.checked)}
              className="h-4 w-4 rounded border-neutral-300 accent-blue-700"
            />
            Special offers only
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-9 items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              <X className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-[#f8f9fb] px-6 py-16 text-center">
          <h2 className="font-display text-lg font-semibold text-neutral-900">
            No matching products found
          </h2>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            Try clearing your search term, expanding the price limit, or selecting a different
            category.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 h-10 rounded-md bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {filteredProducts.map((product) => (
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
      )}
    </div>
  );
}
