import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown, Search, Sparkles, X } from 'lucide-react';
import {
  CollectionGroup,
  JEWELLERY_CATEGORIES,
  JewelleryCategory,
  SortOption,
} from '../types/jewellery';
import { JEWELLERY_PRODUCTS } from '../data/products';
import { COLLECTION_GROUPS } from '../utils/formatters';
import { ProductCard } from './ProductCard';

interface CollectionSectionProps {
  activeGroup: CollectionGroup;
  activeCategory: JewelleryCategory | 'ALL';
  searchQuery: string;
  sortBy: SortOption;
  onSelectGroup: (group: CollectionGroup) => void;
  onSelectCategory: (cat: JewelleryCategory | 'ALL') => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
}

const GROUP_KEYS = Object.keys(COLLECTION_GROUPS) as CollectionGroup[];

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  activeGroup,
  activeCategory,
  searchQuery,
  sortBy,
  onSelectGroup,
  onSelectCategory,
  onSearchChange,
  onSortChange,
  searchInputRef,
}) => {
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: JEWELLERY_PRODUCTS.length };
    for (const product of JEWELLERY_PRODUCTS) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleCategories = useMemo(() => {
    const groupCats = COLLECTION_GROUPS[activeGroup];
    if (groupCats === 'ALL') return JEWELLERY_CATEGORIES;
    return groupCats;
  }, [activeGroup]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const groupAllowed = COLLECTION_GROUPS[activeGroup];

    const list = JEWELLERY_PRODUCTS.filter((product) => {
      if (activeCategory !== 'ALL' && product.category !== activeCategory) {
        return false;
      }
      if (activeCategory === 'ALL' && groupAllowed !== 'ALL') {
        if (!groupAllowed.includes(product.category)) return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.details.metal.toLowerCase().includes(q) ||
        product.details.gemstone.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.priceInr - b.priceInr;
        case 'price-desc':
          return b.priceInr - a.priceInr;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'popular':
        default:
          return b.popularityScore - a.popularityScore;
      }
    });
  }, [activeGroup, activeCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    onSelectGroup('All');
    onSelectCategory('ALL');
    onSearchChange('');
    onSortChange('popular');
  };

  return (
    <section
      id="collections"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-backdrop-scrim mx-auto max-w-3xl rounded-3xl px-4 py-6 text-center sm:px-8"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0a0a0f]/85 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[#F6E2A2] shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>The ASTREON Vault</span>
        </div>

        <h2 className="font-editorial text-3xl font-semibold tracking-wide text-gold-metallic text-gold-outlined sm:text-5xl">
          Curated Fine Jewellery
        </h2>
        <p className="text-light-outlined mt-3 text-sm leading-relaxed text-[#FFF7E8] sm:text-base">
          Explore {JEWELLERY_PRODUCTS.length} distinct creations spanning solitaire diamonds, 22K
          heritage gold, luminous South Sea pearls, rare gemstones, and bridal suites.
        </p>
      </motion.div>

      {/* Filter & Controls Glass Console */}
      <div className="luxury-glass mt-10 rounded-3xl p-4 sm:p-6">
        {/* Top Row: Collection Group Tabs + Search + Sort */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Group Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {GROUP_KEYS.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => {
                    onSelectGroup(group);
                    onSelectCategory('ALL');
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? 'text-[#050507]'
                      : 'border border-white/15 bg-white/[0.03] text-[#F5EFE6]/80 hover:border-[#D4AF37]/45 hover:text-[#F6E2A2]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeGroupPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C89B34] via-[#F6E2A2] to-[#B88B28]"
                    />
                  )}
                  <span className="relative z-10">{group}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64 lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search ring, emerald, 22K..."
                aria-label="Search jewellery products"
                className="w-full rounded-full border border-white/15 bg-[#060609]/85 py-2.5 pl-10 pr-9 text-xs text-[#F5EFE6] placeholder-[#D8DDE6]/45 outline-none transition-colors focus:border-[#D4AF37]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D8DDE6]/60 hover:text-[#F6E2A2]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#D4AF37]" />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Sort jewellery products"
                className="w-full appearance-none rounded-full border border-white/15 bg-[#060609]/90 py-2.5 pl-9 pr-8 text-xs font-medium text-[#F5EFE6] outline-none transition-colors focus:border-[#D4AF37] sm:w-auto"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="price-asc">Price: Low to High (₹)</option>
                <option value="price-desc">Price: High to Low (₹)</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* 15 Fine Category Filter Strip */}
        <div className="mt-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectCategory('ALL')}
              className={`rounded-xl px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] transition-all ${
                activeCategory === 'ALL'
                  ? 'border border-[#D4AF37] bg-[#D4AF37]/20 text-[#F6E2A2]'
                  : 'border border-white/10 bg-white/[0.02] text-[#D8DDE6]/70 hover:border-[#D4AF37]/40 hover:text-[#F5EFE6]'
              }`}
            >
              All in {activeGroup}
            </button>

            {visibleCategories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-xl px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] transition-all ${
                    selected
                      ? 'border border-[#D4AF37] bg-[#D4AF37]/25 text-[#F6E2A2] shadow-[0_0_16px_rgba(212,175,55,0.2)]'
                      : 'border border-white/10 bg-white/[0.02] text-[#D8DDE6]/75 hover:border-[#D4AF37]/40 hover:text-[#F5EFE6]'
                  }`}
                >
                  {cat}{' '}
                  <span className="ml-1 text-[10px] text-[#D4AF37]/80">
                    ({categoryCounts[cat] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Count & Clear */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D8DDE6]/70">
          <span>
            Showing <strong className="text-[#F6E2A2]">{filteredProducts.length}</strong> of{' '}
            {JEWELLERY_PRODUCTS.length} bespoke pieces
            {activeCategory !== 'ALL' ? ` in ${activeCategory}` : ''}
          </span>
          {(activeGroup !== 'All' || activeCategory !== 'ALL' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37] underline-offset-4 hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <AnimatePresence mode="wait">
        {filteredProducts.length > 0 ? (
          <motion.div
            key={`${activeGroup}-${activeCategory}-${sortBy}-${searchQuery}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="luxury-glass mt-10 rounded-3xl p-12 text-center"
          >
            <p className="font-editorial text-2xl text-[#F6E2A2]">
              No matching creations in this view
            </p>
            <p className="mt-2 text-sm text-[#D8DDE6]/70">
              Try clearing your search term or selecting another fine jewellery category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-gradient-to-r from-[#B88B28] to-[#E9CC7A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#050507]"
            >
              View All {JEWELLERY_PRODUCTS.length} Pieces
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
