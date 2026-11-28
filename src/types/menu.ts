export interface PizzeriaSettings {
  id?: number;
  name: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  whatsappNumber: string;
  address: string;
  openingHours: string;
  deliveryNote: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductSize {
  id?: number;
  productId?: number;
  name: string;
  priceCents: number;
  sortOrder: number;
}

export interface Product {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  ingredients: string[];
  imageUrl: string;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  sizes: ProductSize[];
}

export interface StudioImageOption {
  label: string;
  url: string;
  categoryHint: string;
}

export interface PublicMenuResponse {
  settings: PizzeriaSettings;
  categories: Category[];
  products: Product[];
}

export interface AdminMenuResponse extends PublicMenuResponse {
  studioImages: StudioImageOption[];
}
