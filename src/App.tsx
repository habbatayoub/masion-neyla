import React, { useEffect, useState } from 'react';
import { BrandCraftSection } from './components/BrandCraftSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutSection } from './components/CheckoutSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderLogModal } from './components/OrderLogModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { COPY, SHIPPING_FEE_MAD, STORE_PRODUCTS } from './data/storeData';
import {
  CartItem,
  CheckoutFormState,
  Language,
  OrderRecord,
  SizeOption,
  StoreProduct,
} from './types/store';

const STORAGE_CART_KEY = 'maison_nelya_store_cart_v3';
const STORAGE_ORDERS_KEY = 'maison_nelya_orders_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [activeModalProduct, setActiveModalProduct] =
    useState<StoreProduct | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        return parsed.map((item) => ({
          ...item,
          imageSrc: item.imageSrc.startsWith('/assets/images/')
            ? `/src${item.imageSrc}`
            : item.imageSrc,
        }));
      }
    } catch {
      // Ignore storage read errors
    }
    const defaultProduct = STORE_PRODUCTS[0];
    return [
      {
        id: `${defaultProduct.id}-M`,
        productId: defaultProduct.id,
        productName: defaultProduct.name.fr,
        colorLabel: defaultProduct.colorName.fr,
        imageSrc: defaultProduct.images[0].src,
        size: 'M',
        quantity: 1,
        unitPrice: defaultProduct.priceMad,
      },
    ];
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (saved) return JSON.parse(saved) as OrderRecord[];
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderLogOpen, setIsOrderLogOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const addProductToCart = (
    product: StoreProduct,
    size: SizeOption,
    quantity: number,
    openDrawer: boolean
  ) => {
    const itemId = `${product.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          productName: product.name[lang],
          colorLabel: product.colorName[lang],
          imageSrc: product.images[0].src,
          size,
          quantity,
          unitPrice: product.priceMad,
        },
      ];
    });
    setLastOrder(null);
    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      setToastMsg(`${COPY[lang].addedToast} · ${product.name[lang]} (${size})`);
    }
  };

  const handleExpressOrder = (
    product: StoreProduct,
    size: SizeOption,
    quantity: number
  ) => {
    addProductToCart(product, size, quantity, false);
    const el = document.getElementById('order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInspectById = (productId: string) => {
    const found = STORE_PRODUCTS.find((p) => p.id === productId);
    if (found) {
      setActiveModalProduct(found);
    }
  };

  const handleUpdateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setLastOrder(null);
    const el = document.getElementById('order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitOrder = (form: CheckoutFormState) => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const itemsSummary = cart
      .map(
        (item) =>
          `${item.productName} (${item.colorLabel}, ${item.size}) × ${item.quantity}`
      )
      .join(' | ');

    const nextNum = 1042 + orders.length;
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 16).replace('T', ' ');

    const newOrder: OrderRecord = {
      orderNumber: `MN-${nextNum}`,
      createdAt: dateStr,
      customerName: form.fullName,
      phone: form.phone,
      city: form.city,
      address: form.address,
      notes: form.notes,
      itemsSummary,
      totalQuantity,
      totalMad: subtotal + SHIPPING_FEE_MAD,
      paymentMethod: 'Cash on Delivery',
      status: 'Confirmed',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart([]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#D9D9D9] text-[#212121]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero lang={lang} onInspectProduct={handleInspectById} />

        <CatalogSection
          lang={lang}
          onSelectProduct={(product) => setActiveModalProduct(product)}
          onQuickAdd={(product, size) =>
            addProductToCart(product, size, 1, false)
          }
        />

        <BrandCraftSection lang={lang} />

        <CheckoutSection
          lang={lang}
          cartItems={cart}
          lastOrder={lastOrder}
          onSubmitOrder={handleSubmitOrder}
          onResetConfirmation={() => setLastOrder(null)}
          onOpenOrderLog={() => setIsOrderLogOpen(true)}
        />
      </main>

      <Footer
        lang={lang}
        orderCount={orders.length}
        onOpenOrderLog={() => setIsOrderLogOpen(true)}
      />

      <ProductDetailModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        lang={lang}
        onAddToBag={(product, size, qty) =>
          addProductToCart(product, size, qty, true)
        }
        onExpressOrder={handleExpressOrder}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        lang={lang}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <OrderLogModal
        isOpen={isOrderLogOpen}
        onClose={() => setIsOrderLogOpen(false)}
        lang={lang}
        orders={orders}
        onClearOrders={() => setOrders([])}
      />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-[#212121] text-white px-5 py-3 text-xs font-medium tracking-wider uppercase shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
