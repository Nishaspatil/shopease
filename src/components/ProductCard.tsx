import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductVisual } from './ProductVisual';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onSelect,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#f3f5f8]">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          aria-label={`View details for ${product.name}`}
        >
          <ProductVisual
            name={product.name}
            imageUrl={product.imageUrl}
            illustrationKey={product.illustrationKey}
            className="h-full w-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        {product.tag && (
          <span className="pointer-events-none absolute top-3 left-3 text-xs font-medium tracking-wide text-neutral-900 bg-white/92 px-2 py-0.5 rounded backdrop-blur-sm">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
            isWishlisted
              ? 'text-blue-700'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
          <span>{product.category}</span>
          <RatingStars rating={product.rating} size="sm" />
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1.5 text-left focus:outline-none focus-visible:underline"
        >
          <h3 className="font-display text-base font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-blue-700">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-neutral-900">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-neutral-900 px-3 text-xs font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
