import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../utils/formatters';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setWishlistOpen,
    wishlistProducts,
    toggleWishlist,
    addToCart,
    setSelectedProduct,
    setCartOpen,
  } = useStore();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
          onClick={() => setWishlistOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Wishlist"
            className="flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/30 bg-[#08080c]/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#F6E2A2]">
                    Saved Wishlist
                  </h2>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D8DDE6]/60">
                    {wishlistProducts.length} Treasured{' '}
                    {wishlistProducts.length === 1 ? 'Piece' : 'Pieces'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close Wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5EFE6] hover:border-[#D4AF37] hover:text-[#F6E2A2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {wishlistProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10">
                    <Heart className="h-7 w-7 text-[#D4AF37]" />
                  </div>
                  <p className="font-editorial mt-4 text-xl text-[#F5EFE6]">
                    No Saved Favourites Yet
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#D8DDE6]/65">
                    Tap the heart icon on any ASTREON piece to preserve it in your personal curation.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {wishlistProducts.map((product) => (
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
                          setWishlistOpen(false);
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
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="text-[#D8DDE6]/50 hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="font-editorial text-sm font-semibold text-[#F6E2A2]">
                            {formatInr(product.priceInr)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product.id, 1);
                              setWishlistOpen(false);
                              setCartOpen(true);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B88B28] to-[#E9CC7A] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#050507]"
                          >
                            <ShoppingBag className="h-3 w-3" />
                            <span>Move to Bag</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
