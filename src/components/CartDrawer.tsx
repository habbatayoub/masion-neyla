import React from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { COPY } from '../data/storeData';
import { CartItem, Language } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  items: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const t = COPY[lang];
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#E5E3DF] shadow-2xl">
        <div className="px-6 py-5 border-b border-[#E5E3DF] flex items-center justify-between">
          <h2 className="font-editorial font-bold text-2xl text-[#212121]">
            {t.cart.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center border border-[#E5E3DF] text-[#212121] hover:bg-[#F5F5F4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-editorial font-bold text-2xl text-[#212121] mb-2">
                {t.cart.emptyTitle}
              </p>
              <p className="text-sm text-[#6E6A66] max-w-xs mb-6">
                {t.cart.emptyBody}
              </p>
              <a
                href="#shop"
                onClick={onClose}
                className="px-6 py-3 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
              >
                {t.cart.browseCta}
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E3DF]">
              {items.map((item) => (
                <li key={item.id} className="py-5 first:pt-0 flex gap-4">
                  <div className="w-20 h-24 bg-[#EFEFEF] border border-[#E5E3DF] shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.imageSrc}
                      alt={item.productName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1.5"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#212121] leading-snug">
                        {item.productName}
                      </h3>
                      <span className="text-sm font-semibold text-[#212121] tabular-nums shrink-0">
                        {item.unitPrice * item.quantity} MAD
                      </span>
                    </div>

                    <p className="text-xs text-[#6E6A66] mt-1">
                      <span>{item.colorLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>
                        {t.cart.sizePrefix}: {item.size}
                      </span>
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-[#E5E3DF] h-9">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-full flex items-center justify-center text-[#212121] hover:bg-[#F5F5F4] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-full flex items-center justify-center text-[#212121] hover:bg-[#F5F5F4] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={t.cart.remove}
                        className="inline-flex items-center gap-1 text-xs text-[#6E6A66] hover:text-[#212121] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.cart.remove}</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E5E3DF] bg-[#FAF9F7] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4A4643]">{t.cart.subtotal}</span>
              <span className="text-lg font-semibold text-[#212121] tabular-nums">
                {subtotal} MAD
              </span>
            </div>
            <p className="text-xs text-[#6E6A66]">{t.cart.deliveryNote}</p>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full h-12 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              {t.cart.checkoutCta}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
