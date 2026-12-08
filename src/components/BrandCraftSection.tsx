import React, { useState } from 'react';
import { BRAND_LOGO_SRC, COPY } from '../data/storeData';
import { Language } from '../types/store';

interface BrandCraftSectionProps {
  lang: Language;
}

export const BrandCraftSection: React.FC<BrandCraftSectionProps> = ({ lang }) => {
  const [logoError, setLogoError] = useState(false);
  const t = COPY[lang];

  return (
    <section
      id="maison"
      className="bg-[#D9D9D9] py-14 lg:py-20 border-b border-[#C4C2BE]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 space-y-16">
        {/* 3-Column Store Pillars */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A4643] mb-2">
              {t.craft.sectionKicker}
            </p>
            <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#212121] text-balance">
              {t.craft.sectionTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#C4C2BE] divide-y md:divide-y-0 md:divide-x divide-[#C4C2BE]">
            {t.craft.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="py-8 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <p className="font-editorial font-bold text-2xl text-[#3B2319] mb-3 tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="text-base font-semibold text-[#212121] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#383431]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Story & Seamless Uploaded Maison Nélya Crest */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#D9D9D9] aspect-square max-w-[380px] mx-auto lg:mx-0 flex items-center justify-center overflow-hidden">
              {!logoError ? (
                <img
                  src={BRAND_LOGO_SRC}
                  alt="Maison Nélya official crest logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center p-8">
                  <span className="font-editorial font-bold text-4xl tracking-widest text-[#212121]">
                    NÉLYA
                  </span>
                  <p className="text-xs tracking-[0.28em] uppercase text-[#4A4643] mt-1">
                    Maison
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A4643] mb-3">
              {t.craft.storyKicker}
            </p>
            <h2 className="font-editorial font-bold text-3xl sm:text-4xl leading-tight text-[#212121] text-balance mb-5">
              {t.craft.storyTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#383431] max-w-2xl mb-6">
              {t.craft.storyBody}
            </p>
            <p className="text-xs font-semibold tracking-wide text-[#3B2319]">
              {t.craft.storyMeta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
