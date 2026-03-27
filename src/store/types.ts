export interface Product {
  id: string;
  name: string;           // "iPhone 15 Pro 128GB"
  price: number;          // 99990
  originalPrice?: number; // 119990 (если есть скидка)
  category: string;       // "Смартфоны"
  brand: string;          // "Apple"
  rating: number;         // 4.8 (от 1 до 5)
  reviewsCount: number;   // 1247
  available: boolean;     // true/false
  imageUrl?: string;      // URL изображения
  description: string;    // "Смартфон с тройной камерой и процессором A17 Pro"
  features: string[];     // ["128GB", "Titanium", "5G", "Face ID"]
  isNew?: boolean;        // новинка
  hasDiscount?: boolean;  // есть скидка
}

export const CATEGORIES = [
  'Смартфоны',
  'Ноутбуки', 
  'Планшеты',
  'Наушники',
  'Умные часы',
  'Фотоаппараты',
  'Телевизоры',
  'Игровые приставки'
];

export interface RootState {
  products: {
    items: Product[];
    categories: string[];
  };
  form: {
    // Поля формы
    name: string;
    price: number;
    originalPrice: number;
    category: string;
    brand: string;
    rating: number;
    reviewsCount: number;
    available: boolean;
    description: string;
    features: string[];
    isNew: boolean;
    hasDiscount: boolean;
    // Состояние формы
    isSubmitting: boolean;
    errors: Record<string, string>;
  };
  ui: {
    sortBy: 'name' | 'price' | 'rating';
    sortOrder: 'asc' | 'desc';
    selectedCategory: string;
    selectedBrand: string;
    searchQuery: string;
    notification: string | null;
    favoriteProductIds: string[];
    showOnlyFavorites: boolean;
  };
}