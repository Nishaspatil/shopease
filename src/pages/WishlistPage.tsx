import { ArrowRight, Heart } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface WishlistPageProps {
  products: Product[];
  wishlistIds: string[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onBrowseShop: () => void;
}

export function WishlistPage({
  products,
  wishlistIds,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  onBrowseShop,
}: WishlistPageProps) {
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      <div className="border-b border-neutral-200 pb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900">
          Your Wishlist
        </h1>
        <p className="mt-1 text-sm text-neutral-500 tabular-nums">
          {wishlistedProducts.length} saved {wishlistedProducts.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="mx-auto max-w-md py-20 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-xl font-semibold text-neutral-900">
            No saved favorites yet
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Tap the heart icon on any product to save it here for later.
          </p>
          <button
            type="button"
            onClick={onBrowseShop}
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-md bg-neutral-900 px-5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Browse products
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {wishlistedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted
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
