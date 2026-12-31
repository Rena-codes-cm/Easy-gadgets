import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';
import CartItem from '../components/CartItem';

export default function Cart() {
  const {
    items,
    totalItems,
    subtotal,
    shippingFee,
    total,
    amountToFreeShipping,
    clearCart,
  } = useCart();

  useEffect(() => {
    document.title = 'Shopping Cart — Easy Gadgets';
  }, []);

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div className="min-h-[70vh] bg-[#FAFAF8]">
      <section className="border-b border-[#E8E8E5] bg-[#F3F2EE]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#191919] sm:text-4xl">
            Shopping Cart
          </h1>
          <p className="tabular-nums mt-2 text-sm text-[#666666]">
            {totalItems === 0
              ? 'No items currently in your bag.'
              : `${totalItems} item${totalItems === 1 ? '' : 's'} saved in your browser.`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E8E8E5] bg-white px-6 py-24 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F3F2EE] text-[#666666]">
              <ShoppingBag className="h-9 w-9 stroke-[1.4]" aria-hidden="true" />
            </div>
            <h2 className="font-display mt-6 text-2xl font-semibold text-[#191919]">
              Your shopping cart is empty
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#666666]">
              Looks like you have not added any gadgets yet. Explore our collection of audio gear,
              watches, and desk accessories.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#191919] px-7 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-8">
              {/* Free Shipping Threshold */}
              <div className="mb-6 rounded-xl border border-[#E8E8E5] bg-[#F3F2EE]/70 p-4">
                <p className="text-xs font-medium text-[#191919]">
                  {amountToFreeShipping === 0 ? (
                    <span className="text-[#4169E1]">
                      Your selection qualifies for complimentary standard shipping across India.
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="tabular-nums font-semibold">
                        {formatINR(amountToFreeShipping)}
                      </span>{' '}
                      more to qualify for complimentary standard shipping.
                    </>
                  )}
                </p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E8E8E5]">
                  <div
                    className="h-full bg-[#4169E1] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="divide-y divide-[#E8E8E5] border-y border-[#E8E8E5]">
                {items.map((item) => (
                  <CartItem key={`${item.productId}-${item.finish}`} item={item} />
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="text-sm font-medium text-[#4169E1] hover:underline"
                >
                  ← Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666666] transition-colors hover:text-[#191919]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear cart</span>
                </button>
              </div>
            </div>

            {/* Summary Column */}
            <aside className="rounded-2xl border border-[#E8E8E5] bg-white p-6 sm:p-7 lg:col-span-4 lg:sticky lg:top-24">
              <h2 className="font-display text-lg font-semibold text-[#191919]">
                Order Summary
              </h2>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between text-[#666666]">
                  <dt>Subtotal ({totalItems} items)</dt>
                  <dd className="tabular-nums font-medium text-[#191919]">
                    {formatINR(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between text-[#666666]">
                  <dt>Estimated Shipping</dt>
                  <dd className="tabular-nums font-medium text-[#191919]">
                    {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E8E5] pt-4 text-base font-semibold text-[#191919]">
                  <dt>Estimated Total</dt>
                  <dd className="tabular-nums">{formatINR(total)}</dd>
                </div>
              </dl>

              <p className="mt-2 text-[11px] text-[#777777]">
                Calculated in Indian Rupees (INR). Items remain saved locally in your browser.
              </p>

              {/* Honest static-store separation from payment processing */}
              <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#E8E8E5] bg-[#FAFAF8] p-3.5 text-xs leading-relaxed text-[#666666]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4169E1]" aria-hidden="true" />
                <p>
                  <strong className="font-semibold text-[#191919]">Static Catalog Notice:</strong>{' '}
                  This GitHub Pages site demonstrates client-side cart management only. Checkout and
                  payment gateway integration (such as Razorpay or Stripe) can be connected when
                  deploying to production.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to="/contact"
                  className="flex h-11 w-full items-center justify-center rounded-lg bg-[#191919] px-5 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
                >
                  Inquire About Bulk Orders
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
