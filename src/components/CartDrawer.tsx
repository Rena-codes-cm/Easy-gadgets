import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';
import CartItem from './CartItem';

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    shippingFee,
    total,
    amountToFreeShipping,
    isDrawerOpen,
    closeDrawer,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={closeDrawer}
        className="absolute inset-0 bg-[#191919]/35 backdrop-blur-[2px] animate-fade-in"
      />

      {/* Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-[#FAFAF8] shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-[#E8E8E5] px-6 py-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#191919]">
              Your Cart
            </h2>
            <p className="tabular-nums text-xs text-[#666666]">
              {totalItems} item{totalItems === 1 ? '' : 's'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#191919] transition-colors hover:bg-[#F3F2EE]"
          >
            <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F2EE] text-[#666666]">
              <ShoppingBag className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-[#191919]">
              Your cart is empty
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#666666]">
              Explore our curated collection of wireless audio, watches, and desk essentials.
            </p>
            <Link
              to="/shop"
              onClick={closeDrawer}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[#191919] px-6 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <>
            {/* Free shipping threshold indicator */}
            <div className="border-b border-[#E8E8E5] bg-[#F3F2EE]/70 px-6 py-3.5">
              <p className="text-xs text-[#191919]">
                {amountToFreeShipping === 0 ? (
                  <span className="font-medium text-[#4169E1]">
                    Complimentary shipping unlocked on this order.
                  </span>
                ) : (
                  <>
                    Add{' '}
                    <span className="tabular-nums font-semibold">
                      {formatINR(amountToFreeShipping)}
                    </span>{' '}
                    more for complimentary shipping.
                  </>
                )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#E8E8E5]">
                <div
                  className="h-full bg-[#4169E1] transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              <div className="divide-y divide-[#E8E8E5]">
                {items.map((item) => (
                  <CartItem
                    key={`${item.productId}-${item.finish}`}
                    item={item}
                    compact
                    onNavigate={closeDrawer}
                  />
                ))}
              </div>
            </div>

            <div className="border-t border-[#E8E8E5] bg-white px-6 py-5">
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-[#666666]">
                  <dt>Subtotal</dt>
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
                <div className="flex items-center justify-between border-t border-[#E8E8E5] pt-3 text-base font-semibold text-[#191919]">
                  <dt>Estimated Total</dt>
                  <dd className="tabular-nums">{formatINR(total)}</dd>
                </div>
              </dl>

              <p className="mt-3 text-[11px] leading-relaxed text-[#777777]">
                Static storefront preview: checkout and payment processing are not connected.
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#191919] text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#4169E1]"
                >
                  <span>View Full Cart</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="h-10 w-full rounded-lg border border-[#E8E8E5] bg-white text-sm font-medium text-[#191919] transition-colors hover:bg-[#F3F2EE]"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
