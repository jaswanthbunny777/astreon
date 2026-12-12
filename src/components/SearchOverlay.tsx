import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { JEWELLERY_PRODUCTS } from '../data/products';
import { JEWELLERY_CATEGORIES, JewelleryCategory } from '../types/jewellery';
import { formatInr } from '../utils/formatters';
import { useStore } from '../context/StoreContext';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onApplySearch: (query: string, category?: JewelleryCategory) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  onClose,
  onApplySearch,
}) => {
  const { setSelectedProduct } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return JEWELLERY_PRODUCTS.slice(0, 6);
    return JEWELLERY_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.details.gemstone.toLowerCase().includes(q) ||
        p.details.metal.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-xl sm:pt-28"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="luxury-glass w-full max-w-3xl rounded-3xl p-5 sm:p-7"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <Search className="h-5 w-5 text-[#D4AF37]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onApplySearch(query);
                    onClose();
                  }
                }}
                placeholder="Search diamonds, 22K gold rings, bridal kundan, pearls..."
                className="flex-1 bg-transparent text-sm text-[#F5EFE6] placeholder-[#D8DDE6]/45 outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5EFE6] hover:border-[#D4AF37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Category Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {JEWELLERY_CATEGORIES.slice(0, 8).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onApplySearch('', cat);
                    onClose();
                  }}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#E8D5B5]/85 hover:border-[#D4AF37]/50 hover:text-[#F6E2A2]"
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Instant Matches */}
            <div className="mt-5 grid max-h-[50vh] grid-cols-1 gap-2.5 overflow-y-auto sm:grid-cols-2">
              {matches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    setSelectedProduct(item);
                  }}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 text-left transition-colors hover:border-[#D4AF37]/55 hover:bg-[#D4AF37]/10"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]">
                      {item.category}
                    </p>
                    <p className="font-editorial truncate text-sm font-medium text-[#F5EFE6]">
                      {item.name}
                    </p>
                    <p className="text-xs font-semibold text-[#F6E2A2]">
                      {formatInr(item.priceInr)}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 flex justify-end border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  onApplySearch(query);
                  onClose();
                }}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F6E2A2] hover:text-[#D4AF37]"
              >
                <span>View All Results in Vault</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
