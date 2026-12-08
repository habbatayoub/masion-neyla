export type Language = 'fr' | 'en';

export type CategoryId = 'all' | 'outerwear' | 'sets' | 'hijabs';

export type SizeOption = 'S' | 'M' | 'L' | 'XL';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface ProductGalleryImage {
  src: string;
  isGenerated?: boolean;
  label: {
    fr: string;
    en: string;
  };
  alt: {
    fr: string;
    en: string;
  };
}

export interface StoreProduct {
  id: string;
  slug: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: {
    fr: string;
    en: string;
  };
  name: {
    fr: string;
    en: string;
  };
  shortTag?: {
    fr: string;
    en: string;
  };
  colorName: {
    fr: string;
    en: string;
  };
  swatchHex: string;
  priceMad: number;
  sizes: SizeOption[];
  description: {
    fr: string;
    en: string;
  };
  fitNote: {
    fr: string;
    en: string;
  };
  fabricNote: {
    fr: string;
    en: string;
  };
  images: ProductGalleryImage[];
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  colorLabel: string;
  imageSrc: string;
  size: SizeOption;
  quantity: number;
  unitPrice: number;
}

export interface CheckoutFormState {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  itemsSummary: string;
  totalQuantity: number;
  totalMad: number;
  paymentMethod: string;
  status: 'Confirmed' | 'Pending';
}
