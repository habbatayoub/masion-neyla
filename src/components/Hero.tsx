import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COPY, HERO_LOOKS } from '../data/storeData';
import { Language } from '../types/store';

interface HeroProps {
  lang: Language;
  onInspectProduct: (productId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onInspectProduct }) => {
  const [activeLookIdx, setActiveLookIdx] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();
  const t = COPY[lang];

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveLookIdx((prev) => (prev + 1) % HERO_LOOKS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const activeLook = HERO_LOOKS[activeLookIdx] ?? HERO_LOOKS[0];

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="top"
      className="bg-[#D9D9D9] border-b border-[#C4C2BE] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Bold Editorial Typography & Animated Reveal */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeCurve }}
              className="text-xs font-bold tracking-[0.18em] uppercase text-[#3B2319] mb-4"
            >
              {t.hero.kicker}
            </motion.p>

            <motion.h1
              id="hero-heading"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
              className="font-editorial font-bold text-[clamp(2.75rem,5vw,4.6rem)] leading-[1.01] tracking-[-0.02em] text-[#181615] text-balance mb-6"
            >
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block text-[#3B2319]">{t.hero.headlineLine2}</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: easeCurve }}
              className="text-base sm:text-[17px] leading-relaxed text-[#383431] max-w-xl mb-8"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: easeCurve }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#shop"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-bold tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onInspectProduct(activeLook.productId)}
                className="inline-flex items-center justify-center px-6 py-4 border border-[#212121]/40 hover:border-[#212121] bg-[#E8E7E5] hover:bg-[#F3F3F1] text-[#212121] text-xs font-bold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </motion.div>
          </div>

          {/* Right Column: Transparent Coat Cutout Melting Directly Into Hero Background */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full flex items-center justify-center min-h-[380px] sm:min-h-[480px] lg:min-h-[560px]">
              <AnimatePresence mode="wait">
                {!imgErrors[activeLook.id] ? (
                  <motion.div
                    key={activeLook.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 12, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, scale: 0.98 }
                    }
                    transition={{ duration: 0.75, ease: easeCurve }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <motion.img
                      src={activeLook.src}
                      alt={activeLook.alt[lang]}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [activeLook.id]: true,
                        }))
                      }
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: [0, -8, 0], scale: [1, 1.018, 1] }
                      }
                      transition={
                        shouldReduceMotion
                          ? undefined
                          : {
                              duration: 6,
                              ease: 'easeInOut',
                              repeat: Infinity,
                            }
                      }
                      className="w-full max-w-[490px] max-h-[540px] object-contain drop-shadow-[0_24px_32px_rgba(24,22,21,0.16)]"
                    />
                  </motion.div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center text-[#6E6A66]">
                    <p className="font-editorial text-2xl font-bold text-[#212121]">
                      {activeLook.caption[lang]}
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
