import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { JewelleryCategory } from '../types/jewellery';

interface CategoryHighlightsProps {
  onSelectCategory: (cat: JewelleryCategory) => void;
}

const HIGHLIGHTS: Array<{
  category: JewelleryCategory;
  subtitle: string;
  image: string;
}> = [
  {
    category: 'Diamond Rings',
    subtitle: 'Solitaires & Pavé Halos',
    image: '/products/prod-05.webp',
  },
  {
    category: 'Gold Necklaces',
    subtitle: '22K Heritage Chains & Chokers',
    image: '/products/prod-21.webp',
  },
  {
    category: 'Bridal Jewellery',
    subtitle: 'Royal Kundan & Wedding Suites',
    image: '/products/prod-45.webp',
  },
  {
    category: 'Pearl Jewellery',
    subtitle: 'Luminous South Sea Strands',
    image: '/products/prod-49.webp',
  },
  {
    category: 'Gemstone Jewellery',
    subtitle: 'Emeralds, Rubies & Sapphires',
    image: '/products/prod-53.webp',
  },
  {
    category: 'Bangles',
    subtitle: 'Sculpted Kadas & Hinged Cuffs',
    image: '/products/prod-41.webp',
  },
];

export const CategoryHighlights: React.FC<CategoryHighlightsProps> = ({ onSelectCategory }) => {
  return (
    <section className="relative mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="text-backdrop-scrim mb-8 flex flex-col items-start justify-between gap-3 rounded-2xl px-4 py-3 sm:flex-row sm:items-end sm:px-6">
        <div>
          <p className="text-light-outlined text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F6E2A2]">
            Curated Chapters
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-gold-metallic text-gold-outlined sm:text-3xl">
            Signature Maison Pillars
          </h2>
        </div>
        <p className="text-light-outlined text-xs text-[#F5EFE6]">
          Select a chapter to explore tailored creations in the ASTREON Vault.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {HIGHLIGHTS.map((item, idx) => (
          <motion.button
            key={item.category}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectCategory(item.category)}
            className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#09090e]/80 text-left transition-colors hover:border-[#D4AF37]/65"
          >
            <div className="aspect-[4/4.6] w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.category}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-transparent" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <div className="flex items-center justify-between gap-1">
                <h3 className="font-editorial text-sm font-semibold text-[#F6E2A2] sm:text-base">
                  {item.category}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D4AF37] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-0.5 truncate text-[10px] text-[#E8D5B5]/75">{item.subtitle}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
};
