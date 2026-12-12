import { CollectionGroup, JewelleryCategory } from '../types/jewellery';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  return inrFormatter.format(amount);
}

export const COLLECTION_GROUPS: Record<CollectionGroup, JewelleryCategory[] | 'ALL'> = {
  All: 'ALL',
  Rings: ['Rings', 'Diamond Rings', 'Gold Rings'],
  Necklaces: ['Necklaces', 'Diamond Necklaces', 'Gold Necklaces'],
  Earrings: ['Earrings', 'Stud Earrings', 'Drop Earrings'],
  'Bracelets & Bangles': ['Bracelets', 'Bangles'],
  'Signature Suites': [
    'Bridal Jewellery',
    'Pearl Jewellery',
    'Gemstone Jewellery',
    'Silver Jewellery',
  ],
};
