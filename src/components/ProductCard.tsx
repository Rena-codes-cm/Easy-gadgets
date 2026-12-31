import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Star } from 'lucide-react';
import { formatINR, getDiscountPercent, type Product } from '../data/products';
import { useCart } from '../context/CartContext';
import SafeImage from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openQuickView } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleAdd = () => {
    addToCart(product, 1, product.finishes[0], false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col rounded-xl bg-white p-3.5 ring-1 ring-[#E8E8E5] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(25,25,25,0.14)]">
      {/* Image Well */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F3F2EE]">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View details for ${product.name}`}
        >
          <SafeImage
            src={product.image}
            alt={product.imageAlt}
            fallbackTitle={product.name}
            objectPosition={product.imagePosition}
            imageScale={product.imageScale}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Quiet unboxed text label (no pill badge spam) */}
        {product.badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 text-[11px] font-semibold tracking-[0.04em] ${
              product.badge === 'Sale' ? 'text-[#4169E1]' : 'text-[#191919]'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Quick View trigger */}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 flex h-9 items-center gap-1.5 rounded-lg bg-white/95 px-3 text-xs font-medium text-[#191919] opacity-100 shadow-sm backdrop-blur-sm transition-all duration-150 hover:bg-[#191919] hover:text-white sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Copy & Metadata */}
      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#666666]">
          <span className="truncate">{product.categoryLabel}</span>
          <span className="inline-flex shrink-0 items-center gap-1 tabular-nums text-[#191919]">
            <Star
              className="h-3.5 w-3.5 fill-[#191919] text-[#191919]"
              aria-hidden="true"
            />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="font-display mt-2 text-[1rem] font-semibold leading-snug text-[#191919]">
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors duration-150 hover:text-[#4169E1]"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-3 flex flex-wrap items-baseline gap-2 tabular-nums">
          <span className="text-[0.95rem] font-semibold text-[#191919]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-xs text-[#777777] line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-xs font-medium text-[#4169E1]">{discount}% off</span>
            </>
          )}
        </div>

        {/* Action Row pinned cleanly to card baseline */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock === 0}
            className={`flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
              justAdded
                ? 'bg-[#4169E1] text-white'
                : product.stock === 0
                  ? 'cursor-not-allowed bg-[#F3F2EE] text-[#777777]'
                  : 'bg-[#191919] text-[#FAFAF8] hover:bg-[#4169E1]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added to Cart</span>
              </>
            ) : product.stock === 0 ? (
              <span>Out of Stock</span>
            ) : (
              <span>Add to Cart</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
