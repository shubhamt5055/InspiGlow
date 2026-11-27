/**
 * Central service catalog & URL helpers for InspiGlow.
 * Powers ServicesSidebar and documents the nested category hierarchy.
 */

export type ServiceTree = {
  [category: string]: ServiceTree | string[] | null;
};

export const serviceCategories: ServiceTree = {
  Gents: {
    'Hair Cut & Finish': [
      'Head Massage',
      'Shampoo & Conditioning',
      'Hair/Beard Colouring',
      'Cut and Hair Care',
    ],
    'Hair Colour': null,
    'Skin Care': ['Manicure', 'Pedicure'],
    'Hair Treatments': ['Scalp Treatments'],
    'Hair Texture': ['Perming', 'Straightening', 'Smoothening', 'Rebonding'],
    'Beard Grooming': [
      'Beard Trim',
      'Beard Styling',
      'Beard Shave',
      'Luxury Shave & Beard Spa',
    ],
  },
  Ladies: {
    'Hair Styling': [
      'Hair Cut',
      'Global Colouring',
      'Hair Oiling',
      'Blow Dry',
      'Root Touch Up',
      'Head Massage',
      'Roller Setting',
    ],
    'Make Up': [
      'Base Makeup',
      'Eye Makeup',
      'Party Make up',
      'Engagement Makeup',
      'Bridal & Reception Make up',
    ],
    'Facials & Rituals': ['Bleach'],
    'Hair Treatments': ['Hair Volumizing', 'Scalp Treatment'],
    'Nail Care': ['Nail Filling'],
    'Hand & Feet': ['Spa Manicure', 'Spa Pedicure'],
    'Hair Texture': [
      'Rebonding',
      'Perming',
      'Colour Protection',
      'Hair Smoothening',
      'Hair Keratin Treatment',
    ],
  },
  'Hair Services': ['Hair Wash', 'Hair Styling', 'Hair Spa', 'Hair Massage'],
  'Nail Services': ['Nail Art', 'Permanent Nail Paint', 'Refill'],
  'Body services': ['Face Pack', 'D Tan', 'Body Massage', 'Body Polishing'],
  'Skin Care Services': [
    'Threading',
    'Cleanup Services',
    'Facial Services',
    'Massage Services',
    'Waxing Services',
    'Manicure and Pedicure Services',
  ],
  'Pre Wedding Shoot': null,
  'Groom Packages': null,
  'Mehandi Service Packages': null,
  'Home Services': null,
};

export function createServiceSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function generateServiceUrl(
  category: string,
  subcategory?: string | null,
  subSubcategory?: string | null,
): string {
  let url = '/services/' + createServiceSlug(category);
  if (subcategory) url += '/' + createServiceSlug(subcategory);
  if (subSubcategory) url += '/' + createServiceSlug(subSubcategory);
  return url;
}

export function countServices(category: unknown): number {
  if (Array.isArray(category)) return category.length;
  if (typeof category === 'object' && category !== null) {
    return Object.values(category).reduce((sum, val) => sum + countServices(val), 0);
  }
  return 1;
}
