import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingBag, ShieldAlert, Trash2, X, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../utils/formatters';

interface CartDrawerProps {
  onRequestConciergeQuote: (summaryText: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onRequestConciergeQuote }) => {
  const {
    isCartOpen,
    setCartOpen,
    cartItemsDetailed,
    cartCount,
    cartSubtotalInr,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    setSelectedProduct,
  } = useStore();

  const handleConciergeInquiry = () => {
    const lines = cartItemsDetailed.map(
      ({ product, quantity }) =>
        `- ${product.name} (${product.sku}) x${quantity} — ${formatInr(
          product.priceInr * quantity
        )}`
    );
    const summary = `Private Boutique Reservation / Inquiry for:\n${lines.join(
      '\n'
    )}\nEstimated Subtotal: ${formatInr(cartSubtotalInr)}`;
    setCartOpen(false);
    onRequestConciergeQuote(summary);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag"
            className="flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/30 bg-[#08080c]/95 shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#F6E2A2]">
                    Shopping Bag
                  </h2>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D8DDE6]/60">
                    {cartCount} {cartCount === 1 ? 'Creation' : 'Creations'} Selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close Shopping Bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5EFE6] hover:border-[#D4AF37] hover:text-[#F6E2A2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cartItemsDetailed.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10">
                    <ShoppingBag className="h-7 w-7 text-[#D4AF37]" />
                  </div>
                  <p className="font-editorial mt-4 text-xl text-[#F5EFE6]">
                    Your ASTREON Bag is Empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#D8DDE6]/65">
                    Discover our curated diamond solitaires, 22K gold heirlooms, and gemstone
                    creations to begin your private collection.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItemsDetailed.map(({ product, quantity }) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCartOpen(false);
                          setSelectedProduct(product);
                        }}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#050507]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]">
                              {product.category}
                            </p>
                            <h3 className="font-editorial text-sm font-medium text-[#F5EFE6]">
                              {product.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#D8DDE6]/50 transition-colors hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-white/15 bg-[#060609]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#F5EFE6]/80 hover:text-[#F6E2A2]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-semibold text-[#F6E2A2]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#F5EFE6]/80 hover:text-[#F6E2A2]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-editorial text-sm font-semibold text-[#F6E2A2]">
                            {formatInr(product.priceInr * quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItemsDetailed.length > 0 && (
              <div className="border-t border-white/10 bg-[#060609]/95 p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.18em] text-[#D8DDE6]/70">Subtotal</span>
                  <span className="font-editorial text-2xl font-semibold text-gold-metallic">
                    {formatInr(cartSubtotalInr)}
                  </span>
                </div>

                {/* Transparent Notice — No Fake Checkout */}
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/8 p-3 text-[11px] leading-relaxed text-[#E8D5B5]/85">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>
                    Online card processing requires a live payment gateway integration. Request a
                    private atelier consultation below to reserve or complete acquisition with our
                    concierge.
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleConciergeInquiry}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B88B28] via-[#F2D98D] to-[#C89B34] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#050507]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Request Concierge Reservation</span>
                  </motion.button>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D8DDE6]/55 hover:text-rose-300"
                  >
                    Clear Shopping Bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
