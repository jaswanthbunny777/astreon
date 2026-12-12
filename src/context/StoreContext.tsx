import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, JewelleryProduct } from '../types/jewellery';
import { JEWELLERY_PRODUCTS } from '../data/products';

const CART_STORAGE_KEY = 'astreon_luxury_cart_v1';
const WISHLIST_STORAGE_KEY = 'astreon_luxury_wishlist_v1';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotalInr: number;
  cartItemsDetailed: Array<{ product: JewelleryProduct; quantity: number }>;
  wishlistProducts: JewelleryProduct[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  selectedProduct: JewelleryProduct | null;
  toasts: ToastMessage[];
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSelectedProduct: (product: JewelleryProduct | null) => void;
  addToCart: (productId: string, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  isInCart: (productId: string) => boolean;
  pushToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const productById = new Map<string, JewelleryProduct>(
  JEWELLERY_PRODUCTS.map((item) => [item.id, item])
);

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = readStoredJson<CartItem[]>(CART_STORAGE_KEY, []);
    return Array.isArray(stored)
      ? stored.filter((item) => productById.has(item.productId) && item.quantity > 0)
      : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = readStoredJson<string[]>(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(stored) ? stored.filter((id) => productById.has(id)) : [];
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<JewelleryProduct | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const pushToast = useCallback((text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      const product = productById.get(productId);
      if (!product) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(20, item.quantity + qty) }
              : item
          );
        }
        return [...prev, { productId, quantity: Math.max(1, qty) }];
      });
      pushToast(`Added "${product.name}" to your Shopping Bag`);
    },
    [pushToast]
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(20, quantity) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = productById.get(productId);
      if (!product) return;
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          pushToast(`Removed "${product.name}" from Wishlist`);
          return prev.filter((id) => id !== productId);
        }
        pushToast(`Saved "${product.name}" to Wishlist`);
        return [...prev, productId];
      });
    },
    [pushToast]
  );

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist]);
  const cartSet = useMemo(() => new Set(cart.map((c) => c.productId)), [cart]);

  const isInWishlist = useCallback((id: string) => wishlistSet.has(id), [wishlistSet]);
  const isInCart = useCallback((id: string) => cartSet.has(id), [cartSet]);

  const cartItemsDetailed = useMemo(
    () =>
      cart
        .map((item) => {
          const product = productById.get(item.productId);
          return product ? { product, quantity: item.quantity } : null;
        })
        .filter((x): x is { product: JewelleryProduct; quantity: number } => x !== null),
    [cart]
  );

  const wishlistProducts = useMemo(
    () =>
      wishlist
        .map((id) => productById.get(id))
        .filter((p): p is JewelleryProduct => p !== undefined),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cartItemsDetailed.reduce((acc, item) => acc + item.quantity, 0),
    [cartItemsDetailed]
  );

  const wishlistCount = wishlistProducts.length;

  const cartSubtotalInr = useMemo(
    () =>
      cartItemsDetailed.reduce((acc, item) => acc + item.product.priceInr * item.quantity, 0),
    [cartItemsDetailed]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      cartSubtotalInr,
      cartItemsDetailed,
      wishlistProducts,
      isCartOpen,
      isWishlistOpen,
      selectedProduct,
      toasts,
      setCartOpen,
      setWishlistOpen,
      setSelectedProduct,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      isInCart,
      pushToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      cartSubtotalInr,
      cartItemsDetailed,
      wishlistProducts,
      isCartOpen,
      isWishlistOpen,
      selectedProduct,
      toasts,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      isInCart,
      pushToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
