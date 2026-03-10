import type { Category } from '@/lib/types'

export const categories: Category[] = [
  // Parents
  { id: 'cat-clothes', name: 'Clothes', slug: 'clothes', parentId: null, imageUrl: '/images/D23ADB6C-65DB-4464-BBEC-7E6427DBD39C.webp', displayOrder: 1, active: true },
  { id: 'cat-swimwear', name: 'Swimwear', slug: 'swimwear', parentId: null, imageUrl: '/images/IMG_0081.webp', displayOrder: 2, active: true },
  { id: 'cat-new', name: 'New In', slug: 'new-in', parentId: null, imageUrl: '/images/C4596A82-6B0A-4F14-B7F5-07316B21A5D6.webp', displayOrder: 3, active: true },
  { id: 'cat-sale', name: 'Sale', slug: 'sale', parentId: null, imageUrl: '/images/BB577F49-D134-4F71-933E-42903777720D.webp', displayOrder: 4, active: true },

  // Clothes subcategories
  { id: 'cat-camisas', name: 'Camisas', slug: 'camisas', parentId: 'cat-clothes', imageUrl: '/images/EC0F2A5D-7D6A-4A5E-A3FE-E0D2EFE0A248.webp', displayOrder: 1, active: true },
  { id: 'cat-blusas', name: 'Blusas y Tops', slug: 'blusas-y-tops', parentId: 'cat-clothes', imageUrl: '/images/E4B2C1BF-89AC-4BD9-8C29-3E1E543B05D3.webp', displayOrder: 2, active: true },
  { id: 'cat-vestidos', name: 'Vestidos y Camisones', slug: 'vestidos-y-camisones', parentId: 'cat-clothes', imageUrl: '/images/IMG_0041.webp', displayOrder: 3, active: true },
  { id: 'cat-sacos', name: 'Sacos y Chalecos', slug: 'sacos-y-chalecos', parentId: 'cat-clothes', imageUrl: '/images/C4596A82-6B0A-4F14-B7F5-07316B21A5D6.webp', displayOrder: 4, active: true },
  { id: 'cat-pantalones', name: 'Pantalones y Faldas', slug: 'pantalones-y-faldas', parentId: 'cat-clothes', imageUrl: '/images/D23ADB6C-65DB-4464-BBEC-7E6427DBD39C.webp', displayOrder: 5, active: true },
  { id: 'cat-chompas', name: 'Chompas y Sweaters', slug: 'chompas-y-sweaters', parentId: 'cat-clothes', imageUrl: '/images/BB577F49-D134-4F71-933E-42903777720D.webp', displayOrder: 6, active: true },
  { id: 'cat-bolsos', name: 'Bolsos y Accesorios', slug: 'bolsos-y-accesorios', parentId: 'cat-clothes', imageUrl: '/images/81FCFDD3-4526-49DE-8558-CED6CFFAD889.webp', displayOrder: 7, active: true },

  // Swimwear subcategories
  { id: 'cat-bikinis', name: 'Bikinis', slug: 'bikinis', parentId: 'cat-swimwear', imageUrl: '/images/IMG_0074.webp', displayOrder: 1, active: true },
  { id: 'cat-enterizos', name: 'Enterizos', slug: 'enterizos', parentId: 'cat-swimwear', imageUrl: '/images/IMG_0081.webp', displayOrder: 2, active: true },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug)
}

export function getParentCategories(): Category[] {
  return categories.filter(c => c.parentId === null)
}

export function getSubcategories(parentId: string): Category[] {
  return categories.filter(c => c.parentId === parentId)
}
