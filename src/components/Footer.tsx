import React, { useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND_LOGO_SRC, COPY } from '../data/storeData';
import { Language } from '../types/store';

interface FooterProps {
  lang: Language;
  orderCount: number;
  onOpenOrderLog: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [logoError, setLogoError] = useState(false);
  const t = COPY[lang];

  return (
    <footer className="bg-[#D9D9D9] py-12 border-t border-[#C4C2BE]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#C4C2BE]">
          <div>
            {!logoError ? (
              <img
                src={BRAND_LOGO_SRC}
                alt="Maison Nélya"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-auto object-contain"
              />
            ) : (
              <p className="font-editorial font-bold text-2xl tracking-[0.08em] text-[#212121]">
                NÉLYA Maison
              </p>
            )}
            <p className="text-sm text-[#383431] mt-2">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#383431]">
            <span>{t.footer.delivery}</span>
            <a
              href="https://instagram.com/maison_nelya_"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#ECECEB] hover:bg-[#212121] text-[#212121] hover:text-white border border-[#B8B5B0] hover:border-[#212121] text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>@maison_nelya_</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A4643]">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
