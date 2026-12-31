import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatINR } from '../data/products';
import { useCart, type HydratedCartItem } from '../context/CartContext';
import SafeImage from './SafeImage';

interface CartItemProps {
  item: HydratedCartItem;
  compact?: boolean;
  onNavigate?: () => void;
}

export default function CartItem({ item, compact = false, onNavigate }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, finish, quantity, lineTotal } = item;

  return (
    <div className={`flex gap-4 ${compact ? 'py-4' : 'py-6'}`}>
      <Link
        to={`/product/${product.slug}`}
        onClick={onNavigate}
        className={`shrink-0 overflow-hidden rounded-lg bg-[#F3F2EE] ${
          compact ? 'h-20 w-24' : 'h-24 w-28 sm:h-28 sm:w-36'
        }`}
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fallbackTitle={product.name}
          objectPosition={product.imagePosition}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display truncate text-sm font-semibold text-[#191919] sm:text-base">
              <Link
                to={`/product/${product.slug}`}
                onClick={onNavigate}
                className="transition-colors hover:text-[#4169E1]"
              >
                {product.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-xs text-[#666666]">
              {finish} · <span className="tabular-nums">{formatINR(product.price)}</span> each
            </p>
          </div>
          <p className="tabular-nums shrink-0 text-sm font-semibold text-[#191919] sm:text-base">
            {formatINR(lineTotal)}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-lg border border-[#E8E8E5] bg-white">
            <button
              type="button"
              onClick={() => updateQuantity(product.id, finish, quantity - 1)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-8 w-8 items-center justify-center text-[#191919] transition-colors hover:bg-[#F3F2EE]"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              className="tabular-nums min-w-[2rem] text-center text-xs font-semibold text-[#191919]"
              aria-live="polite"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(product.id, finish, quantity + 1)}
              disabled={quantity >= product.stock}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-8 w-8 items-center justify-center text-[#191919] transition-colors hover:bg-[#F3F2EE] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(product.id, finish)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666666] transition-colors hover:text-[#191919]"
            aria-label={`Remove ${product.name} from cart`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
}
