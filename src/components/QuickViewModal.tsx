import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Star, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, getDiscountPercent } from '../data/products';
import SafeImage from './SafeImage';

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();
  const [selectedFinish, setSelectedFinish] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedFinish(quickViewProduct.finishes[0] || 'Standard');
      setQuantity(1);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const discount = getDiscountPercent(
    quickViewProduct.price,
    quickViewProduct.originalPrice
  );

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity, selectedFinish, true);
    closeQuickView();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view for ${quickViewProduct.name}`}
    >
      <button
        type="button"
        aria-label="Close quick view"
        onClick={closeQuickView}
        className="absolute inset-0 bg-[#191919]/40 backdrop-blur-[2px] animate-fade-in"
      />

      <div className="relative z-10 grid w-full max-w-[880px] overflow-hidden rounded-2xl bg-[#FAFAF8] shadow-2xl animate-scale-in md:grid-cols-2">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view modal"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#191919] shadow-sm transition-colors hover:bg-[#191919] hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Image side */}
        <div className="aspect-[4/3] w-full bg-[#F3F2EE] md:aspect-auto md:h-full">
          <SafeImage
            src={quickViewProduct.image}
            alt={quickViewProduct.imageAlt}
            fallbackTitle={quickViewProduct.name}
            objectPosition={quickViewProduct.imagePosition}
            imageScale={quickViewProduct.imageScale}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content side */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-[#666666]">
            <span>{quickViewProduct.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#191919]">
              <Star className="h-3.5 w-3.5 fill-[#191919]" aria-hidden="true" />
              {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount})
            </span>
          </div>

          <h2 className="font-display mt-2 pr-8 text-2xl font-semibold tracking-[-0.02em] text-[#191919]">
            {quickViewProduct.name}
          </h2>

          <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-xl font-semibold text-[#191919]">
              {formatINR(quickViewProduct.price)}
            </span>
            {quickViewProduct.originalPrice && (
              <>
                <span className="text-sm text-[#777777] line-through">
                  {formatINR(quickViewProduct.originalPrice)}
                </span>
                <span className="text-xs font-medium text-[#4169E1]">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#666666]">
            {quickViewProduct.shortDescription}
          </p>

          {/* Finish selector */}
          {quickViewProduct.finishes.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-medium text-[#191919]">
                Finish: <span className="font-normal text-[#666666]">{selectedFinish}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {quickViewProduct.finishes.map((finish) => {
                  const active = selectedFinish === finish;
                  return (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#191919] bg-[#191919] text-white'
                          : 'border-[#E8E8E5] bg-white text-[#191919] hover:border-[#191919]'
                      }`}
                    >
                      {finish}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex h-11 items-center rounded-lg border border-[#E8E8E5] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center text-[#191919] hover:bg-[#F3F2EE]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="tabular-nums min-w-[2.25rem] text-center text-sm font-semibold text-[#191919]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(quickViewProduct.stock, q + 1))
                }
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center text-[#191919] hover:bg-[#F3F2EE]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex h-11 flex-1 items-center justify-center rounded-lg bg-[#191919] px-5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
            >
              Add to Cart
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#E8E8E5] pt-4 text-xs">
            <span className="tabular-nums text-[#666666]">
              {quickViewProduct.stock} units available
            </span>
            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={closeQuickView}
              className="inline-flex items-center gap-1 font-medium text-[#4169E1] hover:underline"
            >
              <span>View Full Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
