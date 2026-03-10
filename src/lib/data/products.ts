import type { Product } from '@/lib/types'

export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Camisa Rayas Cielo',
    slug: 'camisa-rayas-cielo',
    description: 'Una camisa de algodón con rayas azul cielo y blanco, con nudo frontal y cuello abierto. Ligera, fresca y perfecta para el verano. Cada pieza es irrepetible.',
    shortDescription: 'Algodón 100% · Edición limitada',
    price: 149,
    categoryId: 'cat-camisas',
    active: true,
    tags: ['new_in', 'featured'],
    details: 'Modelo mide 1.67 m y usa talla S. Largo: 68 cm en talla S. Corte regular.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Talla única con mayor amplitud en hombros. Para asesoría de talla escríbenos al WhatsApp.',
    careInstructions: 'Lavar a mano en agua fría. No usar secadora. Planchar a temperatura baja.',
    fiberComposition: { algodón: 100 },
    images: [
      { id: 'img-001-1', productId: 'prod-001', url: '/images/EC0F2A5D-7D6A-4A5E-A3FE-E0D2EFE0A248.webp', alt: 'Camisa Rayas Cielo - frente', displayOrder: 1, colorName: 'Cielo' },
      { id: 'img-001-2', productId: 'prod-001', url: '/images/B56C9E2E-5677-4478-8EFF-9B515D742AD6.webp', alt: 'Camisa Rayas Cielo - cruzada', displayOrder: 2, colorName: 'Cielo' },
    ],
    variants: [
      { id: 'var-001-S', productId: 'prod-001', colorName: 'Cielo', colorHex: '#A8C5DA', size: 'S', stock: 4, sku: 'CRC-CIE-S' },
      { id: 'var-001-M', productId: 'prod-001', colorName: 'Cielo', colorHex: '#A8C5DA', size: 'M', stock: 6, sku: 'CRC-CIE-M' },
      { id: 'var-001-L', productId: 'prod-001', colorName: 'Cielo', colorHex: '#A8C5DA', size: 'L', stock: 3, sku: 'CRC-CIE-L' },
    ],
  },
  {
    id: 'prod-002',
    name: 'Camisa Rayas Rosa',
    slug: 'camisa-rayas-rosa',
    description: 'Camisa de lino con rayas rosadas, escote en V profundo y caída fluida. Diseñada para llevarse suelta o recogida. Ideal para un look casual de alto impacto.',
    shortDescription: 'Lino 90% · Algodón 10%',
    price: 149,
    comparePrice: 185,
    categoryId: 'cat-camisas',
    active: true,
    tags: ['sale'],
    details: 'Modelo mide 1.67 m y usa talla S. Largo: 72 cm en talla S. Corte oversized.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Talla única con amplitud generosa. Recomendamos tomar la medida de busto para asesoría.',
    careInstructions: 'Lavar a mano en agua fría. Tender a la sombra. Planchar en húmedo.',
    fiberComposition: { lino: 90, algodón: 10 },
    images: [
      { id: 'img-002-1', productId: 'prod-002', url: '/images/E4B2C1BF-89AC-4BD9-8C29-3E1E543B05D3.webp', alt: 'Camisa Rayas Rosa - frente', displayOrder: 1, colorName: 'Rosa' },
    ],
    variants: [
      { id: 'var-002-S', productId: 'prod-002', colorName: 'Rosa', colorHex: '#D4A0A0', size: 'S', stock: 5, sku: 'CRR-ROS-S' },
      { id: 'var-002-M', productId: 'prod-002', colorName: 'Rosa', colorHex: '#D4A0A0', size: 'M', stock: 3, sku: 'CRR-ROS-M' },
      { id: 'var-002-L', productId: 'prod-002', colorName: 'Rosa', colorHex: '#D4A0A0', size: 'L', stock: 2, sku: 'CRR-ROS-L' },
    ],
  },
  {
    id: 'prod-003',
    name: 'Blazer Bordado Khaki',
    slug: 'blazer-bordado-khaki',
    description: 'Blazer de lino con bordados artesanales en tono tostado. Doble bolsillo frontal, botones metálicos y caída estructurada. Una pieza statement con carácter propio.',
    shortDescription: 'Lino 100% · Bordado artesanal',
    price: 260,
    categoryId: 'cat-sacos',
    active: true,
    tags: ['new_in', 'featured'],
    details: 'Modelo mide 1.67 m y usa talla S. Largo: 62 cm en talla S. Corte boxy.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Hombros ligeramente caídos por diseño. Recomendamos elegir el talle habitual.',
    careInstructions: 'Limpiar en seco. No lavar en agua. Guardar en bolsa de tela.',
    fiberComposition: { lino: 100 },
    images: [
      { id: 'img-003-1', productId: 'prod-003', url: '/images/C4596A82-6B0A-4F14-B7F5-07316B21A5D6.webp', alt: 'Blazer Bordado Khaki - frente', displayOrder: 1, colorName: 'Khaki' },
      { id: 'img-003-2', productId: 'prod-003', url: '/images/53012EC1-9746-4B42-8C32-590AA68D0E16.webp', alt: 'Blazer Bordado Rosa - alternativo', displayOrder: 2, colorName: 'Rosa Polvo' },
    ],
    variants: [
      { id: 'var-003-S-K', productId: 'prod-003', colorName: 'Khaki', colorHex: '#8B7D5E', size: 'S', stock: 3, sku: 'BBK-KHK-S' },
      { id: 'var-003-M-K', productId: 'prod-003', colorName: 'Khaki', colorHex: '#8B7D5E', size: 'M', stock: 2, sku: 'BBK-KHK-M' },
      { id: 'var-003-S-P', productId: 'prod-003', colorName: 'Rosa Polvo', colorHex: '#D4B8B8', size: 'S', stock: 4, sku: 'BBK-RSP-S' },
      { id: 'var-003-M-P', productId: 'prod-003', colorName: 'Rosa Polvo', colorHex: '#D4B8B8', size: 'M', stock: 3, sku: 'BBK-RSP-M' },
    ],
  },
  {
    id: 'prod-004',
    name: 'Chompa Merino Terracota',
    slug: 'chompa-merino-terracota',
    description: 'Chompa oversized de lana merino peruano en terracota profundo. Cuello alto con botones naturales, mangas amplias y textura gruesa que abraza el cuerpo.',
    shortDescription: 'Merino 80% · Alpaca 20%',
    price: 185,
    categoryId: 'cat-chompas',
    active: true,
    tags: ['featured'],
    details: 'Modelo mide 1.65 m y usa talla S. Largo: 74 cm en talla S. Talla única.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Corte oversized pronunciado. Una talla cubre S-M. Recomendamos para quienes usan S a M.',
    careInstructions: 'Lavar a mano con agua fría y shampoo suave. Tender plano a la sombra.',
    fiberComposition: { merino: 80, alpaca: 20 },
    images: [
      { id: 'img-004-1', productId: 'prod-004', url: '/images/BB577F49-D134-4F71-933E-42903777720D.webp', alt: 'Chompa Merino Terracota - editorial', displayOrder: 1, colorName: 'Terracota' },
      { id: 'img-004-2', productId: 'prod-004', url: '/images/21D44511-CD2F-48F5-AC98-ABB6B42E5467.webp', alt: 'Chompa Merino Terracota - lifestyle', displayOrder: 2, colorName: 'Terracota' },
    ],
    variants: [
      { id: 'var-004-U', productId: 'prod-004', colorName: 'Terracota', colorHex: '#8B3A2F', size: 'S/M', stock: 5, sku: 'CMT-TRC-SM' },
      { id: 'var-004-L', productId: 'prod-004', colorName: 'Terracota', colorHex: '#8B3A2F', size: 'M/L', stock: 3, sku: 'CMT-TRC-ML' },
    ],
  },
  {
    id: 'prod-005',
    name: 'Short Playa Rayas',
    slug: 'short-playa-rayas',
    description: 'Short de algodón con rayas azul índigo, elástico en cintura y largo midi. Ideal para playa, piscina o verano urbano. Ligero, fresco, irrepetible.',
    shortDescription: 'Algodón 100% · Swimwear',
    price: 95,
    categoryId: 'cat-bikinis',
    active: true,
    tags: ['new_in'],
    details: 'Modelo mide 1.67 m. Largo: 48 cm. Elástico en cintura ajustable.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Talla única con cintura elástica. Ajusta de 60-90 cm de cintura.',
    careInstructions: 'Lavar a mano con agua fría. No usar cloro. Tender a la sombra.',
    fiberComposition: { algodón: 100 },
    images: [
      { id: 'img-005-1', productId: 'prod-005', url: '/images/IMG_0081.webp', alt: 'Short Playa Rayas - frente', displayOrder: 1, colorName: 'Índigo' },
      { id: 'img-005-2', productId: 'prod-005', url: '/images/IMG_0074.webp', alt: 'Short Playa Rayas - detalle', displayOrder: 2, colorName: 'Índigo' },
    ],
    variants: [
      { id: 'var-005-U', productId: 'prod-005', colorName: 'Índigo', colorHex: '#3A5A8C', size: 'Único', stock: 8, sku: 'SPR-IND-U' },
    ],
  },
  {
    id: 'prod-006',
    name: 'Vestido Lino Natural',
    slug: 'vestido-lino-natural',
    description: 'Vestido largo de lino sin teñir en su color natural. Corte recto, escote cuadrado y tirantes ajustables. Minimalismo en su máxima expresión.',
    shortDescription: 'Lino 100% · Color natural sin teñir',
    price: 220,
    categoryId: 'cat-vestidos',
    active: true,
    tags: ['featured'],
    details: 'Modelo mide 1.67 m y usa talla S. Largo: 130 cm en talla S.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Corte recto, talla regular. Recomendamos elegir según medida de busto.',
    careInstructions: 'Lavar a mano en agua fría. No usar secadora. Planchar en húmedo.',
    fiberComposition: { lino: 100 },
    images: [
      { id: 'img-006-1', productId: 'prod-006', url: '/images/D23ADB6C-65DB-4464-BBEC-7E6427DBD39C.webp', alt: 'Vestido Lino Natural - lifestyle', displayOrder: 1, colorName: 'Natural' },
    ],
    variants: [
      { id: 'var-006-S', productId: 'prod-006', colorName: 'Natural', colorHex: '#D4C5A9', size: 'S', stock: 3, sku: 'VLN-NAT-S' },
      { id: 'var-006-M', productId: 'prod-006', colorName: 'Natural', colorHex: '#D4C5A9', size: 'M', stock: 4, sku: 'VLN-NAT-M' },
      { id: 'var-006-L', productId: 'prod-006', colorName: 'Natural', colorHex: '#D4C5A9', size: 'L', stock: 2, sku: 'VLN-NAT-L' },
    ],
  },
  {
    id: 'prod-007',
    name: 'Top Algodón Blanco',
    slug: 'top-algodon-blanco',
    description: 'Top de algodón con escote cuadrado, mangas cortas y detalle acanalado. Básico premium que eleva cualquier look. Disponible en blanco cálido.',
    shortDescription: 'Algodón 100% · Ribbed',
    price: 89,
    comparePrice: 120,
    categoryId: 'cat-blusas',
    active: true,
    tags: ['sale'],
    details: 'Modelo mide 1.67 m y usa talla S. Largo: 42 cm. Corte ajustado.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Corte ajustado. Recomendamos elegir una talla más grande para look relajado.',
    careInstructions: 'Lavar en frío a máquina. Centrifugado suave. No usar secadora.',
    fiberComposition: { algodón: 100 },
    images: [
      { id: 'img-007-1', productId: 'prod-007', url: '/images/IMG_0041.webp', alt: 'Top Algodón Blanco - lifestyle', displayOrder: 1, colorName: 'Blanco Cálido' },
    ],
    variants: [
      { id: 'var-007-S', productId: 'prod-007', colorName: 'Blanco Cálido', colorHex: '#FDFCF9', size: 'S', stock: 6, sku: 'TAB-BLN-S' },
      { id: 'var-007-M', productId: 'prod-007', colorName: 'Blanco Cálido', colorHex: '#FDFCF9', size: 'M', stock: 5, sku: 'TAB-BLN-M' },
      { id: 'var-007-L', productId: 'prod-007', colorName: 'Blanco Cálido', colorHex: '#FDFCF9', size: 'L', stock: 3, sku: 'TAB-BLN-L' },
    ],
  },
  {
    id: 'prod-008',
    name: 'Pantalón Lino Rayas',
    slug: 'pantalon-lino-rayas',
    description: 'Pantalón palazzo de lino con rayas verticales en azul y blanco. Tiro alto, pierna ancha y bolsillos laterales. Elegante y cómodo a la vez.',
    shortDescription: 'Lino 85% · Algodón 15%',
    price: 165,
    categoryId: 'cat-pantalones',
    active: true,
    tags: ['new_in'],
    details: 'Modelo mide 1.67 m y usa talla S. Largo: 98 cm. Tiro alto.',
    shippingInfo: 'Lima: 2-3 días hábiles · Provincias: 5-7 días hábiles · Express La Molina: 24 h',
    sizeFit: 'Corte palazzo amplio. Elegir según medida de cadera.',
    careInstructions: 'Lavar a mano en agua fría. Tender a la sombra. Planchar en húmedo.',
    fiberComposition: { lino: 85, algodón: 15 },
    images: [
      { id: 'img-008-1', productId: 'prod-008', url: '/images/D23ADB6C-65DB-4464-BBEC-7E6427DBD39C.webp', alt: 'Pantalón Lino Rayas - lifestyle', displayOrder: 1, colorName: 'Índigo' },
    ],
    variants: [
      { id: 'var-008-S', productId: 'prod-008', colorName: 'Índigo', colorHex: '#3A5A8C', size: 'S', stock: 4, sku: 'PLR-IND-S' },
      { id: 'var-008-M', productId: 'prod-008', colorName: 'Índigo', colorHex: '#3A5A8C', size: 'M', stock: 3, sku: 'PLR-IND-M' },
    ],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.categoryId === categoryId && p.active)
}

export function getProductsByTag(tag: Product['tags'][number]): Product[] {
  return products.filter(p => p.tags.includes(tag) && p.active)
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase()
  return products.filter(p =>
    p.active && (
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
    )
  )
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.tags.includes('featured') && p.active).slice(0, 4)
}

export function getNewInProducts(): Product[] {
  return products.filter(p => p.tags.includes('new_in') && p.active)
}
