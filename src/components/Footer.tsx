import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Instagram, Mail, Phone, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { JEWELLERY_CATEGORIES, JewelleryCategory } from '../types/jewellery';
import { useStore } from '../context/StoreContext';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectCategory: (category: JewelleryCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onSelectCategory }) => {
  const { pushToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsletterEmail.trim())) {
      pushToast('Please enter a valid email address for the ASTREON Journal.');
      return;
    }
    setSubscribed(true);
    pushToast('Subscribed to ASTREON private previews & atelier dispatches.');
    setNewsletterEmail('');
  };

  return (
    <footer className="relative border-t border-[#D4AF37]/25 bg-[#040406]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo-astreon.webp"
                alt="ASTREON Logo"
                className="h-14 w-14 rounded-full border border-[#D4AF37]/45 object-cover"
              />
              <div>
                <p className="font-editorial text-2xl font-semibold tracking-[0.26em] text-gold-metallic">
                  ASTREON
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-[#E8D5B5]/85">
                  A LEGACY OF BRILLIANCE
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#D8DDE6]/70">
              An international luxury jewellery house celebrating luminous diamond solitaires, 22K
              heritage gold, and bespoke bridal artistry.
            </p>

            {/* Social Channels */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {SITE_CONFIG.socials.map((soc) =>
                soc.url ? (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:text-[#F6E2A2]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{soc.label}</span>
                  </a>
                ) : (
                  <button
                    key={soc.id}
                    type="button"
                    onClick={() => {
                      pushToast(`${soc.label}: ${soc.handle}`);
                      onNavigateSection('contact');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-[#D8DDE6]/80 transition-colors hover:border-[#D4AF37] hover:text-[#F6E2A2]"
                  >
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                    <span>{soc.label}</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#D8DDE6]/75">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Collections', id: 'collections' },
                { label: 'About ASTREON', id: 'about' },
                { label: 'Private Concierge', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="transition-colors hover:text-[#F6E2A2]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 15 Jewellery Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Jewellery Categories
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#D8DDE6]/75">
              {JEWELLERY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onSelectCategory(category);
                    onNavigateSection('collections');
                  }}
                  className="truncate text-left transition-colors hover:text-[#F6E2A2]"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Atelier Contact & Newsletter
            </h3>
            <div className="mt-4 space-y-2 text-xs text-[#E8D5B5]/85">
              <a
                href={`mailto:${SITE_CONFIG.businessEmail}`}
                className="flex items-center gap-2 hover:text-[#F6E2A2]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{SITE_CONFIG.businessEmail}</span>
              </a>
              <a href={SITE_CONFIG.phoneHref} className="flex items-center gap-2 hover:text-[#F6E2A2]">
                <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <p className="text-[11px] text-[#D8DDE6]/55">{SITE_CONFIG.businessAddress}</p>
            </div>

            <form onSubmit={handleNewsletter} className="mt-5">
              <label
                htmlFor="footer-newsletter"
                className="block text-[10px] uppercase tracking-[0.2em] text-[#D8DDE6]/65"
              >
                Private Vault Dispatches
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your email"
                  className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-[#F5EFE6] placeholder-[#D8DDE6]/40 outline-none focus:border-[#D4AF37]"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Subscribe to newsletter"
                  className="shrink-0 rounded-full bg-gradient-to-r from-[#B88B28] to-[#E9CC7A] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050507]"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : 'Join'}
                </motion.button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#D8DDE6]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} ASTREON Fine Jewellery. All rights reserved.</p>
          <p className="font-cormorant tracking-[0.28em] text-[#D4AF37]/85">
            ASTREON · A LEGACY OF BRILLIANCE
          </p>
        </div>
      </div>
    </footer>
  );
};
