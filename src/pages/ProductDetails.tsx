import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, Star } from 'lucide-react';
import {
  formatINR,
  getDiscountPercent,
  getProductBySlug,
  getRelatedProducts,
} from '../data/products';
import { useCart } from '../context/CartContext';
import ProductGrid from '../components/ProductGrid';
import SafeImage from '../components/SafeImage';

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();

  const product = slug ? getProductBySlug(slug) : undefined;
  const [selectedFinish, setSelectedFinish] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} — Easy Gadgets`;
      setSelectedFinish(product.finishes[0] || 'Standard');
      setQuantity(1);
      setAddedFeedback(false);
    } else {
      document.title = 'Product Not Found — Easy Gadgets';
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-[#191919]">
          Product not found
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#666666]">
          The item you are looking for may have moved or is no longer listed in our catalog.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-[#191919] px-6 text-sm font-medium text-white transition-colors hover:bg-[#4169E1]"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const relatedProducts = getRelatedProducts(product, 3);

  const handleAdd = () => {
    addToCart(product, quantity, selectedFinish, true);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="bg-[#FAFAF8]">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#666666]">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 font-medium text-[#191919] hover:text-[#4169E1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Shop</span>
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/shop?category=${product.category}`}
            className="transition-colors hover:text-[#191919]"
          >
            {product.categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-[#777777]">{product.name}</span>
        </nav>

        {/* Contiguous PDP Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Product Image */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E8E8E5] bg-[#F3F2EE]">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                objectPosition={product.imagePosition}
                imageScale={product.imageScale}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Purchase Module & Details */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#666666]">
              <span>{product.categoryLabel}</span>
              {product.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#4169E1]">{product.badge}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[#191919]">
                <Star className="h-3.5 w-3.5 fill-[#191919]" aria-hidden="true" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#191919] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-semibold text-[#191919]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-base text-[#777777] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="text-sm font-medium text-[#4169E1]">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-[#777777]">Inclusive of all applicable taxes (INR).</p>

            <p className="mt-6 text-sm leading-relaxed text-[#666666] sm:text-[0.95rem]">
              {product.description}
            </p>

            {/* Finish Selector */}
            {product.finishes.length > 0 && (
              <div className="mt-7 border-t border-[#E8E8E5] pt-6">
                <p className="text-xs font-semibold text-[#191919]">
                  Finish:{' '}
                  <span className="font-normal text-[#666666]">{selectedFinish}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.finishes.map((finish) => {
                    const active = selectedFinish === finish;
                    return (
                      <button
                        key={finish}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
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

            {/* Quantity & Add to Cart */}
            <div className="mt-7 flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-lg border border-[#E8E8E5] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 items-center justify-center text-[#191919] hover:bg-[#F3F2EE]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular-nums min-w-[2.5rem] text-center text-sm font-semibold text-[#191919]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-11 items-center justify-center text-[#191919] hover:bg-[#F3F2EE]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#191919] px-6 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <span>Add to Cart — {formatINR(product.price * quantity)}</span>
                )}
              </button>
            </div>

            <p className="mt-3 tabular-nums text-xs text-[#666666]">
              {product.stock > 5
                ? `In stock · ${product.stock} units available`
                : `Low stock · Only ${product.stock} units remaining`}
            </p>

            {/* Key Highlights */}
            <div className="mt-8 border-t border-[#E8E8E5] pt-6">
              <h2 className="font-display text-sm font-semibold text-[#191919]">
                Key Highlights
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#666666]">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4169E1]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications Table */}
            <div className="mt-8 border-t border-[#E8E8E5] pt-6">
              <h2 className="font-display text-sm font-semibold text-[#191919]">
                Technical Specifications
              </h2>
              <dl className="mt-3 divide-y divide-[#E8E8E5] text-sm">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-start justify-between gap-4 py-3"
                  >
                    <dt className="text-[#666666]">{spec.label}</dt>
                    <dd className="tabular-nums text-right font-medium text-[#191919]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-[#E8E8E5] pt-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#191919]">
              Related Essentials
            </h2>
            <Link to="/shop" className="text-sm font-medium text-[#4169E1] hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-8">
            <ProductGrid products={relatedProducts} columns={3} />
          </div>
        </section>
      </div>
    </div>
  );
}
