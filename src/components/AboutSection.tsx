import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Crown, Gem, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Gem,
    title: 'Ethically Sourced Brilliance',
    description:
      'Every diamond and rare coloured gemstone is hand-selected for fire, clarity, and traceable provenance, accompanied by independent IGI & GIA dossiers.',
  },
  {
    icon: Crown,
    title: 'Master Karigar Artistry',
    description:
      'Heritage Indian goldsmithing meets contemporary Parisian architectural proportions—hand-finished under 40x magnification for seamless wear.',
  },
  {
    icon: Award,
    title: 'BIS Hallmarked Purity',
    description:
      'Crafted strictly in 22K and 18K solid hallmark gold and 950 platinum, engineered to preserve generational heirloom value.',
  },
  {
    icon: Compass,
    title: 'Bespoke Private Commissions',
    description:
      'From royal bridal trousseaus to custom solitaire engagements, our atelier translates personal milestones into luminous wearable legacy.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="luxury-glass overflow-hidden rounded-[2.25rem] p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Visual Story Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#06060a] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
              <img
                src="/logo-astreon-lg.webp"
                alt="ASTREON — A Legacy of Brilliance Crest"
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <div className="mt-4 border-t border-white/10 pt-4 text-center">
                <p className="font-editorial text-xl tracking-[0.26em] text-gold-metallic">
                  ASTREON
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-[#E8D5B5]/80">
                  A LEGACY OF BRILLIANCE
                </p>
              </div>
            </div>
          </motion.div>

          {/* Brand Narrative & Pillars Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#F6E2A2]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>The House of ASTREON</span>
            </div>

            <h2 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-[#F8F3EA] sm:text-5xl">
              Sculpted in Light.{' '}
              <span className="text-gold-metallic">Forged for Generations.</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#E8D5B5]/85 sm:text-base">
              Born from an obsession with celestial geometry and centuries-old Indian royal
              craftsmanship, <strong className="text-[#F6E2A2]">ASTREON</strong> stands as a
              modern sanctuary of haute joaillerie. Every prong, bezel, and hand-engraved filigree
              is balanced so light enters every facet without obstruction.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#D8DDE6]/75 sm:text-base">
              Whether marking a once-in-a-lifetime bridal celebration or elevating an everyday
              signature silhouette, our creations honour a singular promise:{' '}
              <span className="font-cormorant text-lg italic text-[#F6E2A2]">
                A Legacy of Brilliance.
              </span>
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#D4AF37]/45"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/12 text-[#F6E2A2]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-editorial mt-3 text-base font-medium text-[#F6E2A2]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D8DDE6]/70">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
