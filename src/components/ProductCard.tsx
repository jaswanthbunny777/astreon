import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Eye, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { JewelleryProduct } from '../types/jewellery';
import { formatInr } from '../utils/formatters';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: JewelleryProduct;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { addToCart, toggleWishlist, isInWishlist, isInCart, setSelectedProduct } = useStore();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  // Smooth spring values for 3D perspective tilt & dynamic specular reflection
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.7 };
  const rotateX = useSpring(rotateXRaw, springConfig);
  const rotateY = useSpring(rotateYRaw, springConfig);
  const glareX = useSpring(mouseX, { stiffness: 200, damping: 25 });
  const glareY = useSpring(mouseY, { stiffness: 200, damping: 25 });

  const reflectionGradient = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(248, 226, 158, 0.24), rgba(216, 221, 230, 0.08) 40%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    mouseX.set(px);
    mouseY.set(py);
    // Subtle 3D tilt towards cursor
    rotateXRaw.set(((py - 50) / 50) * -7.5);
    rotateYRaw.set(((px - 50) / 50) * 7.5);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min((index % 4) * 0.06, 0.24) }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          y: hovered ? -10 : 0,
          scale: hovered ? 1.018 : 1,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-[#111117]/95 via-[#0b0b10]/95 to-[#060609]/98 transition-colors duration-300 ${
          hovered
            ? 'border-[#D4AF37]/75 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_32px_rgba(212,175,55,0.22)]'
            : 'border-white/10 shadow-[0_12px_34px_rgba(0,0,0,0.6)]'
        }`}
      >
        {/* Dynamic Gold & Diamond Specular Reflection Overlay */}
        <motion.div
          aria-hidden="true"
          style={{ background: reflectionGradient }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        {/* Top Badges & Wishlist Toggle */}
        <div className="absolute inset-x-3 top-3 z-30 flex items-start justify-between gap-2">
          {product.badge ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/45 bg-[#08080c]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F6E2A2] backdrop-blur-md">
              <Sparkles className="h-2.5 w-2.5 text-[#D4AF37]" />
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.14 }}
            whileTap={{ scale: 0.88 }}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
              wishlisted
                ? 'border-[#D4AF37] bg-[#D4AF37]/25 text-[#F6E2A2]'
                : 'border-white/20 bg-[#08080c]/70 text-[#F5EFE6]/80 hover:border-[#D4AF37]/60 hover:text-[#F6E2A2]'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
          </motion.button>
        </div>

        {/* Product Image Container */}
        <div
          onClick={() => setSelectedProduct(product)}
          className="relative aspect-[4/4.3] w-full cursor-pointer overflow-hidden bg-[#09090d]"
        >
          <motion.img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            animate={{ scale: hovered ? 1.09 : 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="h-full w-full object-cover object-center"
          />

          {/* Subtle gradient vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-black/25 opacity-80" />

          {/* Hover-only Details Strip (Desktop) */}
          <motion.div
            initial={false}
            animate={{
              opacity: hovered ? 1 : 0,
              y: hovered ? 0 : 12,
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-x-3 bottom-3 z-20 hidden rounded-xl border border-[#D4AF37]/30 bg-[#07070b]/85 px-3 py-2 backdrop-blur-md sm:block"
          >
            <div className="flex items-center justify-between text-[11px] text-[#E8D5B5]">
              <span className="truncate">{product.details.purity}</span>
              <span className="text-[#D4AF37]">{product.details.weightGrams}</span>
            </div>
            <p className="mt-0.5 truncate text-[10px] text-[#D8DDE6]/75">
              {product.details.gemstone}
            </p>
          </motion.div>
        </div>

        {/* Card Content */}
        <div className="relative z-20 flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
                {product.category}
              </span>
              <span className="text-[10px] tracking-[0.14em] text-[#D8DDE6]/50">
                {product.sku}
              </span>
            </div>

            <h3
              onClick={() => setSelectedProduct(product)}
              className="font-editorial mt-1.5 cursor-pointer text-base font-medium leading-snug text-[#F8F3EA] transition-colors group-hover:text-[#F6E2A2] sm:text-lg"
            >
              {product.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#D8DDE6]/70">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-4 border-t border-white/10 pt-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-editorial text-lg font-semibold tracking-wide text-gold-metallic sm:text-xl">
                {formatInr(product.priceInr)}
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#D8DDE6]/55">
                Incl. GST
              </span>
            </div>

            {/* Interactive Buttons — Smooth reveal/emphasis on desktop hover, always touch-accessible on mobile */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedProduct(product)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5EFE6] transition-all hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/12 hover:text-[#F6E2A2]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Details</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => addToCart(product.id, 1)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                  inCart
                    ? 'border border-[#D4AF37] bg-[#D4AF37]/25 text-[#F6E2A2]'
                    : 'bg-gradient-to-r from-[#B88B28] via-[#E9CC7A] to-[#C89B34] text-[#050507] shadow-[0_6px_18px_rgba(212,175,55,0.25)] hover:shadow-[0_8px_24px_rgba(212,175,55,0.45)]'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{inCart ? 'Add More' : 'Add Bag'}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};
