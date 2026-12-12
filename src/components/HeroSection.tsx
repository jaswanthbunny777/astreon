import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDownRight, Sparkles, Diamond } from 'lucide-react';

interface HeroSectionProps {
  onExploreCollections: () => void;
  onShopNow: () => void;
}

const PARTICLES = [
  { top: '18%', left: '12%', delay: '0s', size: 5 },
  { top: '28%', left: '84%', delay: '1.2s', size: 6 },
  { top: '65%', left: '16%', delay: '2.1s', size: 4 },
  { top: '72%', left: '80%', delay: '0.7s', size: 5 },
  { top: '42%', left: '72%', delay: '1.8s', size: 4 },
  { top: '52%', left: '26%', delay: '2.8s', size: 5 },
];

const TITLE_SPARKLES = [
  { top: '8%', left: '6%', size: 14, delay: '0s' },
  { top: '18%', left: '34%', size: 11, delay: '0.9s' },
  { top: '6%', left: '64%', size: 15, delay: '1.6s' },
  { top: '24%', left: '92%', size: 12, delay: '0.4s' },
  { top: '76%', left: '18%', size: 11, delay: '2.1s' },
  { top: '78%', left: '78%', size: 13, delay: '1.2s' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCollections,
  onShopNow,
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      {/* Floating gold decorative particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, index) => (
          <span
            key={index}
            className="animate-float-particle absolute rounded-full bg-gradient-to-br from-[#FFF4CC] to-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.85)]"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Unblurred Transparent Framing so the Jewellery Canvas Shines Brightly Behind */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="text-backdrop-scrim mx-auto px-6 py-10 sm:px-12 sm:py-14">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#08080c]/85 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.32em] text-[#F8E7B2] shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Haute Joaillerie Maison</span>
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          </div>

          <div className="hero-stagger relative inline-block">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-6 -inset-y-3">
              {TITLE_SPARKLES.map((s, idx) => (
                <span
                  key={idx}
                  className="sparkle-star animate-star-glint absolute"
                  style={{
                    top: s.top,
                    left: s.left,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    animationDelay: s.delay,
                  }}
                />
              ))}
            </div>
            <h1 className="font-editorial relative text-5xl font-semibold tracking-[0.22em] text-gold-metallic text-gold-outlined-hero sm:text-7xl lg:text-8xl">
              ASTREON
            </h1>
          </div>

          <p className="hero-stagger font-cormorant text-light-outlined mt-3 text-lg font-semibold tracking-[0.42em] text-[#FFF9EE] sm:text-2xl">
            A LEGACY OF BRILLIANCE
          </p>

          <div className="hero-stagger mx-auto my-6 flex items-center justify-center gap-4">
            <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#F6E2A2]/85 sm:w-24" />
            <Diamond className="animate-diamond-twinkle h-4 w-4 text-[#F6E2A2] drop-shadow-[0_0_8px_rgba(246,226,162,0.85)]" />
            <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#F6E2A2]/85 sm:w-24" />
          </div>

          <p className="hero-stagger text-light-outlined mx-auto max-w-2xl text-sm font-normal leading-relaxed text-[#FFF9EE] sm:text-base lg:text-lg">
            Crafted in rare 22K hallmark gold, platinum, and conflict-free solitaires. Each ASTREON
            creation captures timeless celestial fire, heirloom Indian artistry, and modern
            architectural poise.
          </p>

          <div className="hero-stagger mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreCollections}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#B88B28] via-[#F4DC94] to-[#C89B34] px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#050507] shadow-[0_12px_36px_rgba(212,175,55,0.42)] transition-shadow hover:shadow-[0_16px_46px_rgba(242,217,141,0.6)] sm:w-auto"
            >
              <span className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
              <span className="relative">Explore Collections</span>
              <ArrowDownRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onShopNow}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F6E2A2]/70 bg-[#08080c]/65 px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-[#FFF5DC] shadow-[0_8px_28px_rgba(0,0,0,0.5)] transition-colors hover:border-[#F6E2A2] hover:bg-[#D4AF37]/25 sm:w-auto"
            >
              Shop Now
            </motion.button>
          </div>

          {/* Luxury Metrics Ribbon */}
          <div className="hero-stagger mx-auto mt-10 grid max-w-xl grid-cols-3 gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#07070b]/55 px-4 py-4 text-center shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
            <div>
              <p className="font-editorial text-xl font-semibold text-[#F6E2A2] sm:text-2xl">
                60+
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/80">
                Curated Creations
              </p>
            </div>
            <div className="border-x border-white/15">
              <p className="font-editorial text-xl font-semibold text-[#F6E2A2] sm:text-2xl">
                15
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/80">
                Fine Categories
              </p>
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#F6E2A2] sm:text-2xl">
                BIS & IGI
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE6]/80">
                Certified Purity
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
