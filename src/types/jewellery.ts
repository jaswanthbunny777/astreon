export const JEWELLERY_CATEGORIES = [
  'Rings',
  'Diamond Rings',
  'Gold Rings',
  'Necklaces',
  'Diamond Necklaces',
  'Gold Necklaces',
  'Earrings',
  'Stud Earrings',
  'Drop Earrings',
  'Bracelets',
  'Bangles',
  'Bridal Jewellery',
  'Pearl Jewellery',
  'Gemstone Jewellery',
  'Silver Jewellery',
] as const;

export type JewelleryCategory = (typeof JEWELLERY_CATEGORIES)[number];

export type CollectionGroup =
  | 'All'
  | 'Rings'
  | 'Necklaces'
  | 'Earrings'
  | 'Bracelets & Bangles'
  | 'Signature Suites';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'name-asc';

export interface JewelleryProduct {
  id: string;
  sku: string;
  name: string;
  category: JewelleryCategory;
  priceInr: number;
  image: string;
  shortDescription: string;
  details: {
    metal: string;
    purity: string;
    gemstone: string;
    weightGrams: string;
    certification: string;
    craftsmanship: string;
  };
  popularityScore: number;
  badge?: 'Signature' | 'Limited Edition' | 'Bridal Atelier' | 'Bestseller';
  isFeatured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
