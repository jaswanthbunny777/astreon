import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { JEWELLERY_PRODUCTS } from '../data/products';
import { formatInr } from '../utils/formatters';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setCartOpen,
  } = useStore();

  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setZoomed(false);
    setQuantity(1);
  }, [selectedProduct?.id]);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct, setSelectedProduct]);

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameCategory = JEWELLERY_PRODUCTS.filter(
      (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
    );
    const others = JEWELLERY_PRODUCTS.filter(
      (p) => p.category !== selectedProduct.category && p.id !== selectedProduct.id
    ).slice(0, 4);
    return [...sameCategory, ...others].slice(0, 4);
  }, [selectedProduct]);

  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-6"
          onClick={() => setSelectedProduct(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
            className="luxury-glass relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="sticky right-4 top-4 z-30 float-right m-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#08080c]/90 text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:text-[#F6E2A2]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
              {/* Zoomable High-Res Image Column */}
              <div className="lg:col-span-6">
                <div
                  onClick={() => setZoomed((z) => !z)}
                  onMouseMove={handleImageMove}
                  onMouseLeave={() => setZoomed(false)}
                  className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#08080c]"
                >
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }}
                    className={`h-full w-full object-cover transition-transform duration-300 ${
                      zoomed ? 'scale-175 cursor-zoom-out' : 'group-hover:scale-105'
                    }`}
                  />
                  <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] text-[#E8D5B5] backdrop-blur-md">
                    <ZoomIn className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{zoomed ? 'Move cursor to inspect · Click to reset' : 'Click image to zoom'}</span>
                  </div>
                </div>
              </div>

              {/* Specifications & Purchase Column */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F6E2A2]">
                      {selectedProduct.category}
                    </span>
                    <span className="text-xs tracking-[0.16em] text-[#D8DDE6]/55">
                      SKU: {selectedProduct.sku}
                    </span>
                  </div>

                  <h2 className="font-editorial mt-3 text-2xl font-semibold leading-tight text-[#F8F3EA] sm:text-3xl">
                    {selectedProduct.name}
                  </h2>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="font-editorial text-3xl font-semibold text-gold-metallic">
                      {formatInr(selectedProduct.priceInr)}
                    </span>
                    <span className="text-xs text-[#D8DDE6]/60">Inclusive of all taxes & insurance</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#E8D5B5]/85">
                    {selectedProduct.shortDescription}
                  </p>

                  {/* Detailed Specifications Table */}
                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D8DDE6]/50">
                        Precious Metal
                      </span>
                      <span className="mt-0.5 block font-medium text-[#F5EFE6]">
                        {selectedProduct.details.metal}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D8DDE6]/50">
                        Hallmark Purity
                      </span>
                      <span className="mt-0.5 block font-medium text-[#F6E2A2]">
                        {selectedProduct.details.purity}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D8DDE6]/50">
                        Stone Setting
                      </span>
                      <span className="mt-0.5 block font-medium text-[#F5EFE6]">
                        {selectedProduct.details.gemstone}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D8DDE6]/50">
                        Gross Weight
                      </span>
                      <span className="mt-0.5 block font-medium text-[#F5EFE6]">
                        {selectedProduct.details.weightGrams}
                      </span>
                    </div>
                    <div className="col-span-2 border-t border-white/10 pt-2.5">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D8DDE6]/50">
                        Certification & Craftsmanship
                      </span>
                      <span className="mt-0.5 block text-[#E8D5B5]/90">
                        {selectedProduct.details.certification} · {selectedProduct.details.craftsmanship}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quantity & Actions */}
                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-3.5 py-2 text-sm text-[#F5EFE6] hover:text-[#F6E2A2]"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center text-xs font-semibold text-[#F6E2A2]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        className="px-3.5 py-2 text-sm text-[#F5EFE6] hover:text-[#F6E2A2]"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        addToCart(selectedProduct.id, quantity);
                        setSelectedProduct(null);
                        setCartOpen(true);
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B88B28] via-[#F2D98D] to-[#C89B34] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#050507] shadow-[0_10px_30px_rgba(212,175,55,0.35)]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Shopping Bag</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      aria-label="Toggle wishlist"
                      className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                        isInWishlist(selectedProduct.id)
                          ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F6E2A2]'
                          : 'border-white/20 bg-white/5 text-[#F5EFE6]'
                      }`}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          isInWishlist(selectedProduct.id) ? 'fill-[#D4AF37] text-[#D4AF37]' : ''
                        }`}
                      />
                    </motion.button>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#D8DDE6]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                      Insured Vault Transit
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
                      BIS Hallmarked & IGI Verified
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
                      Lifetime Atelier Polish
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Product Recommendations */}
            <div className="border-t border-white/10 px-5 py-6 sm:px-8">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                <h3 className="font-editorial text-lg font-medium text-[#F6E2A2]">
                  Complementary Creations
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {relatedProducts.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => setSelectedProduct(rel)}
                    className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2.5 text-left transition-all hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10"
                  >
                    <div className="aspect-square overflow-hidden rounded-lg bg-[#08080c]">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="font-editorial mt-2 truncate text-xs font-medium text-[#F5EFE6] group-hover:text-[#F6E2A2]">
                      {rel.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#D4AF37]">
                      {formatInr(rel.priceInr)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
