import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_LOGO_SRC, COPY } from '../data/storeData';
import { Language } from '../types/store';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const t = COPY[lang];

  const navLinks = [
    { href: '#shop', label: t.nav.shop },
    { href: '#shop', label: t.nav.outerwear },
    { href: '#maison', label: t.nav.maison },
    { href: '#order', label: t.nav.order },
  ];

  return (
    <>
      {/* Full-width animated horizontal marquee announcement band */}
      <div className="bg-black text-[#F7F5F2] h-9 overflow-hidden flex items-center text-xs tracking-wide select-none">
        <div className="animate-marquee items-center">
          <div className="flex items-center shrink-0">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={`marquee-a-${idx}`}
                className="inline-flex items-center gap-8 pr-8 whitespace-nowrap uppercase tracking-[0.12em] font-medium"
              >
                <span>{t.announcement}</span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
              </span>
            ))}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={`marquee-b-${idx}`}
                className="inline-flex items-center gap-8 pr-8 whitespace-nowrap uppercase tracking-[0.12em] font-medium"
              >
                <span>{t.announcement}</span>
                <span className="opacity-45">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky 3-zone header (height 68px) */}
      <header className="sticky top-0 z-40 bg-[#D9D9D9]/95 backdrop-blur-sm border-b border-[#C4C2BE]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Uploaded Maison Nélya Logo Lockup */}
          <a
            href="#top"
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B2319]"
            aria-label="Maison Nélya"
          >
            {!logoError ? (
              <img
                src={BRAND_LOGO_SRC}
                alt="Maison Nélya"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            ) : (
              <span className="font-editorial text-2xl font-bold tracking-[0.06em] text-[#212121]">
                NÉLYA Maison
              </span>
            )}
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3D3936]"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#181615] hover:underline underline-offset-8 decoration-[#3B2319] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Bag action + mobile toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="inline-flex items-center border border-[#B8B5B0] bg-[#E5E4E2]/70 h-11 md:h-10 px-1.5 sm:px-2 gap-1 text-xs shrink-0"
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                className={`px-1.5 py-1 text-[11px] tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'fr'
                    ? 'font-bold text-[#212121] underline underline-offset-4 decoration-[#3B2319]'
                    : 'font-medium text-[#5A5652] hover:text-[#212121]'
                }`}
              >
                FR
              </button>
              <span aria-hidden="true" className="text-[#8E8983]">
                /
              </span>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-1.5 py-1 text-[11px] tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'font-bold text-[#212121] underline underline-offset-4 decoration-[#3B2319]'
                    : 'font-medium text-[#5A5652] hover:text-[#212121]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`${t.nav.bag} (${cartCount})`}
              className="relative inline-flex items-center justify-center w-11 h-11 border border-[#B8B5B0] text-[#212121] hover:bg-[#CECECC] md:w-auto md:h-auto md:min-h-[40px] md:border-0 md:gap-2 md:px-4 md:py-2 md:bg-[#212121] md:hover:bg-[#3B2319] md:text-white text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 md:w-4 md:h-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="md:hidden absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#3B2319] text-white text-[10px] font-bold leading-none flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
              <span className="hidden md:inline">{t.nav.bag}</span>
              <span className="hidden md:inline tabular-nums">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#212121] border border-[#B8B5B0] hover:bg-[#CECECC] transition-colors cursor-pointer"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#C4C2BE] bg-[#D9D9D9] px-4 py-4 flex flex-col gap-3"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-[#212121] border-b border-[#C4C2BE] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
};
