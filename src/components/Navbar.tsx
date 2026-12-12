import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CollectionGroup } from '../types/jewellery';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectCollectionGroup: (group: CollectionGroup) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateSection,
  onSelectCollectionGroup,
  onOpenSearch,
}) => {
  const { cartCount, wishlistCount, setCartOpen, setWishlistOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCategoryNav = (group: CollectionGroup) => {
    onSelectCollectionGroup(group);
    onNavigateSection('collections');
    setMobileMenuOpen(false);
  };

  const handleSectionNav = (sectionId: string) => {
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
  };

  const navLinks: Array<{ label: string; action: () => void }> = [
    { label: 'HOME', action: () => handleSectionNav('home') },
    { label: 'COLLECTIONS', action: () => handleCategoryNav('All') },
    { label: 'RINGS', action: () => handleCategoryNav('Rings') },
    { label: 'NECKLACES', action: () => handleCategoryNav('Necklaces') },
    { label: 'EARRINGS', action: () => handleCategoryNav('Earrings') },
    { label: 'BRACELETS', action: () => handleCategoryNav('Bracelets & Bangles') },
    { label: 'ABOUT US', action: () => handleSectionNav('about') },
    { label: 'CONTACT', action: () => handleSectionNav('contact') },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#D4AF37]/25 bg-[#060609]/85 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
          : 'border-b border-white/10 bg-gradient-to-b from-[#050507]/85 via-[#050507]/55 to-transparent py-3.5 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={() => handleSectionNav('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
          aria-label="ASTREON Home"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/45 bg-[#08080b] shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-transform duration-500 group-hover:scale-105">
            <img
              src="/logo-astreon.webp"
              alt="ASTREON Emblem"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-none">
            <span className="font-editorial block text-lg font-semibold tracking-[0.26em] text-gold-metallic sm:text-xl">
              ASTREON
            </span>
            <span className="mt-1 block text-[9px] font-medium tracking-[0.28em] text-[#E8D5B5]/85 sm:text-[10px]">
              A LEGACY OF BRILLIANCE
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 xl:flex xl:gap-6"
        >
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="group relative py-1 text-[11px] font-medium tracking-[0.22em] text-[#F5EFE6]/85 transition-colors duration-300 hover:text-[#F6E2A2]"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenSearch}
            className="flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 text-xs tracking-[0.16em] text-[#F5EFE6]/90 transition-colors hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#F6E2A2]"
            aria-label="Search ASTREON Jewellery"
          >
            <Search className="h-4 w-4 text-[#D4AF37]" />
            <span className="hidden md:inline uppercase">Search</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setWishlistOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5EFE6]/90 transition-colors hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:text-[#F6E2A2]"
            aria-label={`Open Wishlist (${wishlistCount} items)`}
          >
            <Heart className="h-4 w-4 text-[#D4AF37]" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gradient-to-br from-[#F6E2A2] to-[#B68B2C] px-1 text-[10px] font-bold text-[#050507]">
                {wishlistCount}
              </span>
            )}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/12 px-3.5 text-xs font-medium tracking-[0.16em] text-[#F6E2A2] transition-all hover:border-[#F6E2A2] hover:bg-[#D4AF37]/25"
            aria-label={`Open Shopping Bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4 text-[#D4AF37]" />
            <span className="hidden sm:inline uppercase">Bag</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#F6E2A2] to-[#B68B2C] px-1.5 text-[10px] font-bold text-[#050507]">
              {cartCount}
            </span>
          </motion.button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5EFE6] xl:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#07070b]/95 backdrop-blur-2xl xl:hidden"
          >
            <nav className="mx-auto grid max-w-4xl grid-cols-2 gap-2 px-6 py-5 sm:grid-cols-4">
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-left text-xs font-medium tracking-[0.2em] text-[#F5EFE6]/90 transition-colors hover:border-[#D4AF37]/45 hover:bg-[#D4AF37]/10 hover:text-[#F6E2A2]"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
