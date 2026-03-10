export interface Category {
  id: string
  name: string
  slug: string
  parentId: string | null
  imageUrl: string
  displayOrder: number
  active: boolean
}

export interface ProductVariant {
  id: string
  productId: string
  colorName: string
  colorHex: string
  size: string
  stock: number
  sku: string
}

export interface ProductImage {
  id: string
  productId: string
  url: string
  alt: string
  displayOrder: number
  colorName?: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  price: number
  comparePrice?: number
  categoryId: string
  active: boolean
  tags: ('new_in' | 'sale' | 'featured' | 'pre_order')[]
  details: string
  shippingInfo: string
  sizeFit: string
  careInstructions: string
  fiberComposition: Record<string, number>
  images: ProductImage[]
  variants: ProductVariant[]
}

export interface CartItem {
  productId: string
  variantId: string
  productName: string
  colorName: string
  colorHex: string
  size: string
  price: number
  quantity: number
  imageUrl: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  role: 'customer' | 'admin'
  createdAt: string
}

export interface Address {
  firstName: string
  lastName: string
  company?: string
  address: string
  number: string
  reference?: string
  city: string
  district: string
  phone: string
  documentType: 'dni' | 'ruc'
  documentNumber: string
}

export interface OrderItem {
  id: string
  productId: string
  variantId: string
  productName: string
  variantDetails: { color: string; size: string }
  price: number
  quantity: number
  imageUrl: string
}

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  status: 'pending_payment' | 'confirmed' | 'preparing' | 'shipped' | 'delivered' | 'cancelled'
  subtotal: number
  shippingCost: number
  total: number
  shippingAddress: Address
  trackingNumber?: string
  notes?: string
  items: OrderItem[]
  createdAt: string
}

export interface WishlistItem {
  productId: string
  addedAt: string
}
