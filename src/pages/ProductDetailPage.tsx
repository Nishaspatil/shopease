import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../utils/storage';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { RatingStars } from '../components/RatingStars';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  onBackToShop: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailPage({
  product,
  allProducts,
  wishlistIds,
  onBackToShop,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
}: ProductDetailPageProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? 'default');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedVariantId(product.variants[0]?.id ?? 'default');
    setQuantity(1);
  }, [product]);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const isWishlisted = wishlistIds.includes(product.id);

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(allProducts.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 animate-fade-in">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-3 text-sm text-neutral-500">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-1.5 font-medium text-neutral-700 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to shop
        </button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true" className="hidden sm:inline">/</span>
        <span className="hidden truncate text-neutral-900 sm:inline">{product.name}</span>
      </div>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Sticky Product Showcase */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl bg-[#f3f5f8] lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full">
              <ProductVisual
                name={product.name}
                imageUrl={product.imageUrl}
                illustrationKey={product.illustrationKey}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wide text-blue-700">{product.category}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <RatingStars rating={product.rating} reviewCount={product.reviewCount} size="md" />
            <span aria-hidden="true" className="text-neutral-300">·</span>
            <span className="text-sm font-medium text-neutral-700">
              In stock ({product.stock} available)
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3 border-b border-neutral-200 pb-6 tabular-nums">
            <span className="font-display text-3xl font-semibold text-neutral-900">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-neutral-400 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
                <span className="text-sm font-medium text-blue-700">
                  Save {formatCurrency(product.originalPrice - product.price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-6 text-base leading-relaxed text-neutral-600">{product.description}</p>

          {/* Variant Selector */}
          {product.variants.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-neutral-900">Finish</span>
                <span className="text-neutral-500">{selectedVariant?.label}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex h-10 items-center gap-2 rounded-md border px-3 text-sm transition-colors ${
                        active
                          ? 'border-neutral-900 bg-neutral-50 font-medium text-neutral-900'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ backgroundColor: variant.hex }}
                        aria-hidden="true"
                      />
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Wishlist */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex h-12 w-fit items-center rounded-md border border-neutral-300 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-11 items-center justify-center text-neutral-700 hover:bg-neutral-100 rounded-l-md"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums w-12 text-center text-sm font-semibold text-neutral-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
                className="flex h-full w-11 items-center justify-center text-neutral-700 hover:bg-neutral-100 rounded-r-md"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(product, selectedVariant?.id ?? 'default', quantity)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart · {formatCurrency(product.price * quantity)}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border transition-colors ${
                isWishlisted
                  ? 'border-blue-700 bg-blue-50 text-blue-700'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900'
              }`}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Shipping & Coverage Notes */}
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-neutral-200 pt-6 text-sm text-neutral-600">
            <div className="flex items-center gap-3">
              <Truck className="h-4 w-4 shrink-0 text-neutral-500" />
              <span>Free standard shipping on orders over $75</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="h-4 w-4 shrink-0 text-neutral-500" />
              <span>30-day hassle-free returns and exchanges</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-neutral-500" />
              <span>Backed by our 2-year quality guarantee</span>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="font-display text-sm font-semibold text-neutral-900">Key Highlights</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-neutral-600">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specs Table */}
          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h2 className="font-display text-sm font-semibold text-neutral-900">Specifications</h2>
            <dl className="mt-3 divide-y divide-neutral-100 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-neutral-500">{spec.label}</dt>
                  <dd className="text-right font-medium text-neutral-900 tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-neutral-200 pt-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900">
          You may also like
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {relatedProducts.map((related) => (
            <ProductCard
              key={related.id}
              product={related}
              isWishlisted={wishlistIds.includes(related.id)}
              onSelect={onSelectProduct}
              onAddToCart={(p) => onAddToCart(p, p.variants[0]?.id ?? 'default', 1)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
