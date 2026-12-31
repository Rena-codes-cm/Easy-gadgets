import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
  type Product,
} from '../data/products';

const STORAGE_KEY = 'easy_gadgets_cart_v1';

export interface CartEntry {
  productId: string;
  finish: string;
  quantity: number;
}

export interface HydratedCartItem extends CartEntry {
  product: Product;
  lineTotal: number;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  amountToFreeShipping: number;
  isDrawerOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  addToCart: (product: Product, quantity?: number, finish?: string, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, finish: string) => void;
  updateQuantity: (productId: string, finish: string, quantity: number) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadStoredCart(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartEntry =>
        typeof entry?.productId === 'string' &&
        typeof entry?.finish === 'string' &&
        typeof entry?.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>(() => loadStoredCart());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, [entries]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const items = useMemo<HydratedCartItem[]>(() => {
    return entries
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...entry,
          product,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter((item): item is HydratedCartItem => item !== null);
  }, [entries]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotal, 0),
    [items]
  );

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [subtotal]);

  const amountToFreeShipping = useMemo(() => {
    if (subtotal === 0) return FREE_SHIPPING_THRESHOLD;
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  }, [subtotal]);

  const total = subtotal + shippingFee;

  const addToCart = (
    product: Product,
    quantity = 1,
    finish?: string,
    openDrawerOnAdd = false
  ) => {
    const selectedFinish = finish || product.finishes[0] || 'Standard';
    setEntries((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.finish === selectedFinish
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        const nextQty = Math.min(product.stock, updated[existingIndex].quantity + quantity);
        updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          finish: selectedFinish,
          quantity: Math.min(product.stock, Math.max(1, quantity)),
        },
      ];
    });

    if (openDrawerOnAdd) {
      setIsDrawerOpen(true);
    } else {
      setToastMessage(`Added ${product.name} to your cart`);
    }
  };

  const removeFromCart = (productId: string, finish: string) => {
    setEntries((prev) =>
      prev.filter((item) => !(item.productId === productId && item.finish === finish))
    );
  };

  const updateQuantity = (productId: string, finish: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, finish);
      return;
    }
    const product = PRODUCTS.find((p) => p.id === productId);
    const maxStock = product?.stock ?? 99;
    setEntries((prev) =>
      prev.map((item) =>
        item.productId === productId && item.finish === finish
          ? { ...item, quantity: Math.min(maxStock, quantity) }
          : item
      )
    );
  };

  const clearCart = () => setEntries([]);

  const value: CartContextValue = {
    items,
    totalItems,
    subtotal,
    shippingFee,
    total,
    amountToFreeShipping,
    isDrawerOpen,
    quickViewProduct,
    toastMessage,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    dismissToast: () => setToastMessage(null),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
