import React, { useEffect, useState } from 'react';
import { ChevronDown, Minus, Plus, Ruler, X } from 'lucide-react';
import { COPY, SIZE_GUIDE_ROWS } from '../data/storeData';
import { Language, SizeOption, StoreProduct } from '../types/store';

interface ProductDetailModalProps {
  product: StoreProduct | null;
  onClose: () => void;
  lang: Language;
  onAddToBag: (product: StoreProduct, size: SizeOption, quantity: number) => void;
  onExpressOrder: (
    product: StoreProduct,
    size: SizeOption,
    quantity: number
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  lang,
  onAddToBag,
  onExpressOrder,
}) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<
    'fit' | 'fabric' | 'shipping' | null
  >('fit');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedSize('M');
    setQuantity(1);
    setOpenAccordion('fit');
    setShowSizeGuide(false);
  }, [product?.id]);

  if (!product) return null;

  const t = COPY[lang];
  const activeImg = product.images[activeImgIdx] ?? product.images[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 bg-white border border-[#E5E3DF] max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Top Modal Close Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E5E3DF] px-5 sm:px-8 py-3.5 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.14em] text-[#6E6A66]">
            {product.categoryLabel[lang]} · {product.colorName[lang]}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.productModal.close}
            className="w-10 h-10 flex items-center justify-center border border-[#E5E3DF] text-[#212121] hover:bg-[#F5F5F4] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative bg-[#EFEFEF] border border-[#E5E3DF] aspect-square flex items-center justify-center overflow-hidden">
              <img
                src={activeImg.src}
                alt={activeImg.alt[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain p-6"
              />
              {activeImg.isGenerated && (
                <span className="absolute bottom-3 left-3 bg-black/70 text-white px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase pointer-events-none">
                  Généré pour le démo
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.images.map((img, idx) => {
                  const isActive = idx === activeImgIdx;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`border bg-[#EFEFEF] text-left cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[#212121]'
                          : 'border-[#E5E3DF] hover:border-[#8C867F]'
                      }`}
                    >
                      <div className="aspect-square overflow-hidden flex items-center justify-center">
                        <img
                          src={img.src}
                          alt={img.alt[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain p-2"
                        />
                      </div>
                      <div className="px-2 py-1.5 bg-white border-t border-[#E5E3DF]">
                        <p className="text-[11px] text-[#4A4643] truncate">
                          {img.label[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6">
            <h2
              id="pdp-modal-title"
              className="font-editorial font-bold text-3xl sm:text-4xl text-[#212121] text-balance mb-2"
            >
              {product.name[lang]}
            </h2>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-4">
              <span className="text-xl font-semibold text-[#212121] tabular-nums">
                {product.priceMad} MAD
              </span>
              <span className="text-xs text-[#6E6A66]">
                {t.productModal.deliveryNote}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#4A4643] mb-6 pb-5 border-b border-[#E5E3DF]">
              {product.description[lang]}
            </p>

            {/* Shade Info */}
            <div className="flex items-center justify-between text-xs mb-5">
              <span className="uppercase tracking-wider text-[#6E6A66]">
                {t.productModal.colorLabel}
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[#212121]">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: product.swatchHex }}
                />
                {product.colorName[lang]}
              </span>
            </div>

            {/* Size Selector (All Sizes Available) */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="uppercase tracking-wider text-[#6E6A66]">
                    {t.productModal.sizeLabel}
                  </span>
                  <span aria-hidden="true" className="text-[#C4C0B9]">
                    ·
                  </span>
                  <span className="font-medium text-[#3B2319]">
                    {t.productModal.stockLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#4A4643] hover:text-[#212121] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.productModal.sizeGuide}</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {product.sizes.map((size) => {
                  const isActive = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isActive}
                      className={`py-2.5 border text-xs font-semibold tracking-wider transition-colors cursor-pointer min-h-[42px] ${
                        isActive
                          ? 'border-[#212121] bg-[#212121] text-white'
                          : 'border-[#E5E3DF] bg-white text-[#212121] hover:border-[#212121]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-4 border border-[#E5E3DF] bg-[#FAF9F7] p-3 overflow-x-auto">
                  <p className="text-xs font-semibold text-[#212121] mb-2">
                    {t.sizeGuideModal.title} — {t.sizeGuideModal.subtitle}
                  </p>
                  <table className="w-full text-left text-xs tabular-nums">
                    <thead className="border-b border-[#E5E3DF] text-[#6E6A66]">
                      <tr>
                        <th className="py-1.5 pr-2">{t.sizeGuideModal.sizeCol}</th>
                        <th className="py-1.5 pr-2">{t.sizeGuideModal.chestCol}</th>
                        <th className="py-1.5 pr-2">{t.sizeGuideModal.lengthCol}</th>
                        <th className="py-1.5">{t.sizeGuideModal.fitCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E3DF]">
                      {SIZE_GUIDE_ROWS.map((row) => (
                        <tr key={row.size}>
                          <td className="py-1.5 pr-2 font-semibold">{row.size}</td>
                          <td className="py-1.5 pr-2">{row.chest}</td>
                          <td className="py-1.5 pr-2">{row.length}</td>
                          <td className="py-1.5">
                            {lang === 'fr' ? row.fitFr : row.fitEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-3 mb-7">
              <div className="flex items-center gap-3">
                <div
                  className="inline-flex items-center border border-[#E5E3DF] bg-white h-12 shrink-0"
                  role="group"
                  aria-label={t.productModal.quantityLabel}
                >
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-[#212121] hover:bg-[#F5F5F4] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-[#212121] hover:bg-[#F5F5F4] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product, selectedSize, quantity);
                    onClose();
                  }}
                  className="flex-1 h-12 px-5 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
                >
                  {t.productModal.addToBag} ·{' '}
                  <span className="tabular-nums">
                    {product.priceMad * quantity} MAD
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onExpressOrder(product, selectedSize, quantity);
                  onClose();
                }}
                className="w-full h-11 px-5 border border-[#3B2319] text-[#3B2319] hover:bg-[#3B2319] hover:text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
              >
                {t.productModal.expressOrder}
              </button>
            </div>

            {/* Clean Accordions */}
            <div className="border-t border-[#E5E3DF]">
              {[
                {
                  key: 'fit' as const,
                  title: t.productModal.fitTitle,
                  body: product.fitNote[lang],
                },
                {
                  key: 'fabric' as const,
                  title: t.productModal.fabricTitle,
                  body: product.fabricNote[lang],
                },
                {
                  key: 'shipping' as const,
                  title: t.productModal.shippingTitle,
                  body: t.productModal.shippingBody,
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.key;
                return (
                  <div key={acc.key} className="border-b border-[#E5E3DF]">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion((prev) =>
                          prev === acc.key ? null : acc.key
                        )
                      }
                      aria-expanded={isOpen}
                      className="w-full py-3.5 flex items-center justify-between text-left text-sm font-medium text-[#212121] hover:text-[#3B2319] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6E6A66] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-3.5 text-sm leading-relaxed text-[#57534E]">
                        {acc.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
