import React, { useState } from 'react';
import { CheckCircle2, FileSpreadsheet, Truck } from 'lucide-react';
import { COPY, MOROCCAN_CITIES, SHIPPING_FEE_MAD } from '../data/storeData';
import {
  CartItem,
  CheckoutFormState,
  Language,
  OrderRecord,
} from '../types/store';

interface CheckoutSectionProps {
  lang: Language;
  cartItems: CartItem[];
  lastOrder: OrderRecord | null;
  onSubmitOrder: (form: CheckoutFormState) => void;
  onResetConfirmation: () => void;
  onOpenOrderLog: () => void;
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({
  lang,
  cartItems,
  lastOrder,
  onSubmitOrder,
  onResetConfirmation,
  onOpenOrderLog,
}) => {
  const t = COPY[lang];

  const [form, setForm] = useState<CheckoutFormState>({
    fullName: '',
    phone: '',
    city: 'Casablanca',
    address: '',
    notes: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const total = subtotal + (cartItems.length > 0 ? SHIPPING_FEE_MAD : 0);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setErrorMsg(t.checkout.emptyBagWarning);
      return;
    }
    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !form.city.trim() ||
      !form.address.trim()
    ) {
      setErrorMsg(t.checkout.validationError);
      return;
    }

    onSubmitOrder({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
    });
    setForm({
      fullName: '',
      phone: '',
      city: 'Casablanca',
      address: '',
      notes: '',
    });
    setErrorMsg(null);
  };

  return (
    <section
      id="order"
      className="bg-[#D9D9D9] py-14 lg:py-20 border-b border-[#C4C2BE]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A4643] mb-2">
            {t.checkout.kicker}
          </p>
          <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#212121] text-balance mb-3">
            {t.checkout.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#383431]">
            {t.checkout.subtitle}
          </p>
        </div>

        {lastOrder ? (
          <div className="bg-white border border-[#E5E3DF] p-6 sm:p-10 max-w-3xl">
            <div className="flex items-start gap-4 mb-6">
              <CheckCircle2
                className="w-7 h-7 text-[#3B2319] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#6E6A66] mb-1">
                  {t.checkout.orderRefLabel} ·{' '}
                  <span className="font-semibold text-[#212121] tabular-nums">
                    {lastOrder.orderNumber}
                  </span>
                </p>
                <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#212121] mb-2">
                  {t.checkout.confirmedTitle}
                </h3>
                <p className="text-sm text-[#4A4643]">
                  {t.checkout.confirmedSubtitle}
                </p>
              </div>
            </div>

            <div className="border-t border-b border-[#E5E3DF] py-5 my-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#6E6A66] mb-1">
                  {t.checkout.fullName}
                </p>
                <p className="font-medium text-[#212121]">
                  {lastOrder.customerName}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6E6A66] mb-1">
                  {t.checkout.phone}
                </p>
                <p className="font-medium text-[#212121] tabular-nums">
                  {lastOrder.phone}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6E6A66] mb-1">
                  {t.checkout.city} &amp; {t.checkout.address}
                </p>
                <p className="font-medium text-[#212121]">
                  {lastOrder.city} — {lastOrder.address}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6E6A66] mb-1">
                  {t.checkout.total}
                </p>
                <p className="font-semibold text-[#3B2319] tabular-nums">
                  {lastOrder.totalMad} MAD ({lastOrder.paymentMethod})
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-[#6E6A66] mb-1">
                  {t.checkout.summaryTitle}
                </p>
                <p className="font-medium text-[#212121]">
                  {lastOrder.itemsSummary}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResetConfirmation}
                className="px-6 py-3 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
              >
                {t.checkout.placeAnother}
              </button>
              <button
                type="button"
                onClick={onOpenOrderLog}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#E5E3DF] hover:border-[#212121] bg-white text-[#212121] text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                <span>{t.checkout.viewSheetPreview}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 bg-[#ECECEB] border border-[#C4C2BE] p-6 sm:p-8 space-y-5"
            >
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 border border-[#8B2E2E]/30 bg-[#FDF5F5] text-xs font-medium text-[#7A2020]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4A4643] mb-2"
                  >
                    {t.checkout.fullName} *
                  </label>
                  <input
                    id="checkout-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder={t.checkout.fullNamePlaceholder}
                    className="w-full h-11 px-3.5 border border-[#DCD9D3] bg-white text-sm text-[#212121] placeholder:text-[#9A958E] focus:outline-none focus:border-[#212121]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4A4643] mb-2"
                  >
                    {t.checkout.phone} *
                  </label>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder={t.checkout.phonePlaceholder}
                    className="w-full h-11 px-3.5 border border-[#DCD9D3] bg-white text-sm text-[#212121] placeholder:text-[#9A958E] focus:outline-none focus:border-[#212121]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4A4643] mb-2"
                  >
                    {t.checkout.city} *
                  </label>
                  <select
                    id="checkout-city"
                    name="city"
                    required
                    value={form.city}
                    onChange={handleChange}
                    className="w-full h-11 px-3.5 border border-[#DCD9D3] bg-white text-sm text-[#212121] focus:outline-none focus:border-[#212121]"
                  >
                    {MOROCCAN_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium uppercase tracking-wider text-[#4A4643] mb-2"
                  >
                    {t.checkout.address} *
                  </label>
                  <input
                    id="checkout-address"
                    name="address"
                    type="text"
                    required
                    value={form.address}
                    onChange={handleChange}
                    placeholder={t.checkout.addressPlaceholder}
                    className="w-full h-11 px-3.5 border border-[#DCD9D3] bg-white text-sm text-[#212121] placeholder:text-[#9A958E] focus:outline-none focus:border-[#212121]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-medium uppercase tracking-wider text-[#4A4643] mb-2"
                >
                  {t.checkout.notes}
                </label>
                <textarea
                  id="checkout-notes"
                  name="notes"
                  rows={2}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder={t.checkout.notesPlaceholder}
                  className="w-full p-3.5 border border-[#DCD9D3] bg-white text-sm text-[#212121] placeholder:text-[#9A958E] focus:outline-none focus:border-[#212121]"
                />
              </div>

              <div className="p-4 border border-[#E5E3DF] bg-[#FAF9F7] flex items-start gap-3">
                <Truck
                  className="w-5 h-5 text-[#3B2319] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#212121]">
                    {t.checkout.paymentTitle}
                  </p>
                  <p className="text-xs text-[#57534E] mt-0.5">
                    {t.checkout.paymentDesc}
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-[#212121] hover:bg-[#3B2319] text-white text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
              >
                {t.checkout.submitBtn} ·{' '}
                <span className="tabular-nums">{total} MAD</span>
              </button>
            </form>

            {/* Right: Live Order Summary */}
            <div className="lg:col-span-5 bg-[#ECECEB] border border-[#C4C2BE] p-6 sm:p-8">
              <h3 className="font-editorial font-bold text-2xl text-[#212121] pb-4 border-b border-[#C4C2BE] mb-5">
                {t.checkout.summaryTitle}
              </h3>

              {cartItems.length === 0 ? (
                <div className="py-4 space-y-4">
                  <p className="text-sm text-[#57534E]">
                    {t.checkout.emptyBagWarning}
                  </p>
                  <a
                    href="#shop"
                    className="inline-block px-5 py-2.5 border border-[#212121] text-[#212121] hover:bg-[#212121] hover:text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                  >
                    {t.checkout.browseStoreCta}
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  <ul className="divide-y divide-[#E5E3DF]">
                    {cartItems.map((item) => (
                      <li key={item.id} className="py-3 first:pt-0 flex gap-3.5">
                        <div className="w-16 h-20 bg-[#EFEFEF] border border-[#E5E3DF] shrink-0 flex items-center justify-center">
                          <img
                            src={item.imageSrc}
                            alt={item.productName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain p-1"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#212121] truncate">
                            {item.productName}
                          </p>
                          <p className="text-xs text-[#6E6A66] mt-0.5">
                            {item.colorLabel} · {t.cart.sizePrefix} {item.size}{' '}
                            · ×{item.quantity}
                          </p>
                          <p className="text-sm font-semibold text-[#212121] tabular-nums mt-1.5">
                            {item.unitPrice * item.quantity} MAD
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-[#E5E3DF] pt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between text-[#57534E]">
                      <span>{t.checkout.subtotal}</span>
                      <span className="tabular-nums">{subtotal} MAD</span>
                    </div>
                    <div className="flex items-center justify-between text-[#57534E]">
                      <span>{t.checkout.delivery}</span>
                      <span className="font-medium text-[#3B2319]">
                        {t.checkout.freeDelivery}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#E5E3DF] text-base font-semibold text-[#212121]">
                      <span>{t.checkout.total}</span>
                      <span className="tabular-nums">{total} MAD</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
