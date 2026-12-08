import React, { useMemo, useState } from 'react';
import { Eye, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CATEGORIES, COPY, STORE_PRODUCTS } from '../data/storeData';
import {
  CategoryId,
  Language,
  SizeOption,
  SortOption,
  StoreProduct,
} from '../types/store';

interface CatalogSectionProps {
  lang: Language;
  onSelectProduct: (product: StoreProduct) => void;
  onQuickAdd: (product: StoreProduct, size: SizeOption) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  lang,
  onSelectProduct,
  onQuickAdd,
}) => {
  const t = COPY[lang];
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? [...STORE_PRODUCTS]
        : STORE_PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      base.sort((a, b) => a.priceMad - b.priceMad);
    } else if (sortBy === 'price-desc') {
      base.sort((a, b) => b.priceMad - a.priceMad);
    }
    return base;
  }, [activeCategory, sortBy]);

  return (
    <section id="shop" className="bg-[#D9D9D9] py-14 lg:py-20 border-b border-[#C4C2BE]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A4643] mb-2">
              {t.catalog.kicker}
            </p>
            <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#212121] text-balance mb-3">
              {t.catalog.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#383431]">
              {t.catalog.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end shrink-0">
            <span className="text-xs text-[#4A4643] tabular-nums whitespace-nowrap">
              {filteredProducts.length} {t.catalog.itemsCount}
            </span>
            <label htmlFor="catalog-sort" className="sr-only">
              {t.catalog.sortLabel}
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 border border-[#B8B5B0] bg-[#E8E7E5] text-xs font-medium text-[#212121] focus:outline-none focus:border-[#212121] cursor-pointer"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="price-asc">{t.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.catalog.sortPriceDesc}</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#C4C2BE]"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase border transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] ${
                  isActive
                    ? 'border-[#212121] bg-[#212121] text-white'
                    : 'border-[#B8B5B0] bg-[#E5E4E2] text-[#212121] hover:border-[#212121]'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* 3-Column Botiga-Inspired Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {filteredProducts.map((product, index) => {
            const primaryImg = product.images[0];
            const secondaryImg = product.images[1] ?? product.images[0];
            const showSecondary = hoveredId === product.id && product.images.length > 1;
            const activeImg = showSecondary ? secondaryImg : primaryImg;

            return (
              <motion.article
                key={product.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.25) }}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group flex flex-col bg-[#ECECEB] border border-[#C4C2BE] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                {/* Product Visual Container on uniform #EFEFEF matching original photos */}
                <div className="relative bg-[#EFEFEF] aspect-[4/4.4] overflow-hidden border-b border-[#C4C2BE]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`${product.name[lang]} — ${t.catalog.viewDetails}`}
                    className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B2319]"
                  >
                    {!imgErrors[activeImg.src] ? (
                      <img
                        src={activeImg.src}
                        alt={activeImg.alt[lang]}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({
                            ...prev,
                            [activeImg.src]: true,
                          }))
                        }
                        className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-[#4F4B47]">
                        {product.name[lang]}
                      </div>
                    )}
                  </button>

                  {/* Single quiet unboxed corner label if present */}
                  {product.shortTag && (
                    <span className="absolute top-3 left-3 bg-[#212121] text-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase pointer-events-none">
                      {product.shortTag[lang]}
                    </span>
                  )}

                  {/* Generated Demo Indicator */}
                  {activeImg.isGenerated && (
                    <span className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase pointer-events-none">
                      Généré pour le démo
                    </span>
                  )}
                </div>

                {/* Clean Card Metadata & Actions */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-[#4F4B47] mb-1.5">
                      <span className="truncate">
                        {product.categoryLabel[lang]} · {product.colorName[lang]}
                      </span>
                      <span
                        className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: product.swatchHex }}
                        aria-hidden="true"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left text-base font-semibold text-[#212121] hover:text-[#3B2319] transition-colors cursor-pointer leading-snug"
                    >
                      {product.name[lang]}
                    </button>

                    <div className="flex items-baseline justify-between gap-2 mt-2">
                      <span className="text-[15px] font-semibold text-[#212121] tabular-nums">
                        {product.priceMad} MAD
                      </span>
                      <span className="text-xs text-[#4F4B47]">
                        {t.catalog.allAvailable}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#D2D0CC]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-3 border border-[#B8B5B0] bg-[#F5F5F4] hover:border-[#212121] text-[#212121] text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.catalog.viewDetails}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(product, 'M')}
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-3 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.catalog.quickAdd}</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
