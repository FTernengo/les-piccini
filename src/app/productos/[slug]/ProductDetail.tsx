'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, Minus, Heart, Share2 } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useWishlistStore } from '@/lib/store/wishlistStore'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'
import { toast } from 'sonner'

// Unique color names from variants
function getColors(product: Product) {
  const seen = new Set<string>()
  return product.variants.filter(v => {
    if (seen.has(v.colorName)) return false
    seen.add(v.colorName)
    return true
  })
}

function getSizesForColor(product: Product, colorName: string) {
  return product.variants.filter(v => v.colorName === colorName)
}

export default function ProductDetail({ product }: { product: Product }) {
  const colors = getColors(product)
  const [selectedColor, setSelectedColor] = useState(colors[0]?.colorName ?? '')
  const sizesForColor = getSizesForColor(product, selectedColor)
  const [selectedVariantId, setSelectedVariantId] = useState(sizesForColor[0]?.id ?? '')
  const [activeImage, setActiveImage] = useState(0)
  const [openAccordion, setOpenAccordion] = useState<string | null>('descripcion')

  const addItem = useCartStore(s => s.addItem)
  const openCart = useCartStore(s => s.openCart)
  const { toggle, has } = useWishlistStore()

  const selectedVariant = product.variants.find(v => v.id === selectedVariantId)

  const handleColorChange = (colorName: string) => {
    setSelectedColor(colorName)
    const sizes = getSizesForColor(product, colorName)
    setSelectedVariantId(sizes[0]?.id ?? '')
    // Switch image to color-specific if available
    const imgIdx = product.images.findIndex(i => i.colorName === colorName)
    if (imgIdx >= 0) setActiveImage(imgIdx)
  }

  const handleAddToCart = () => {
    if (!selectedVariant) return
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      productName: product.name,
      colorName: selectedVariant.colorName,
      colorHex: selectedVariant.colorHex,
      size: selectedVariant.size,
      price: product.price,
      quantity: 1,
      imageUrl: product.images[0]?.url ?? '',
    })
    openCart()
    toast.success(`${product.name} añadido a la cesta`)
  }

  const accordions = [
    { key: 'descripcion', label: 'Descripción', content: product.description },
    { key: 'detalles', label: 'Detalles', content: product.details },
    { key: 'envios', label: 'Envíos', content: product.shippingInfo },
    { key: 'size', label: 'Size & Fit', content: product.sizeFit },
    { key: 'cuidados', label: 'Composición y Cuidados', content: `${Object.entries(product.fiberComposition).map(([k, v]) => `${k} ${v}%`).join(' · ')}\n\n${product.careInstructions}` },
  ]

  return (
    <div className="section-pad py-8 md:py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8">
        <Link href="/" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">INICIO</Link>
        <span className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.65rem' }}>›</span>
        <Link href="/productos" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">PRODUCTOS</Link>
        <span className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.65rem' }}>›</span>
        <span className="label-caps">{product.name.toUpperCase()}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Gallery */}
        <div>
          {/* Main image */}
          <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-cream-dark)] mb-3">
            <Image
              src={product.images[activeImage]?.url ?? product.images[0]?.url}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />
            {product.tags.includes('new_in') && (
              <span className="absolute top-4 left-4 bg-[var(--color-lp-text)] text-[var(--color-cream)] px-2 py-1" style={{ fontSize: '0.55rem', letterSpacing: '0.15em', fontFamily: 'var(--font-body)' }}>NEW</span>
            )}
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-20 overflow-hidden border-2 transition-colors ${activeImage === i ? 'border-[var(--color-lp-text)]' : 'border-transparent'}`}
                >
                  <Image src={img.url} alt={img.alt} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
          {/* Progress bar */}
          {product.images.length > 1 && (
            <div className="flex gap-1 mt-3">
              {product.images.map((_, i) => (
                <div key={i} className={`h-0.5 flex-1 transition-colors ${i === activeImage ? 'bg-[var(--color-gold)]' : 'bg-[var(--color-lp-border)]'}`} />
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="heading-display text-2xl md:text-4xl mb-2">{product.name}</h1>
          <p className="text-[var(--color-lp-muted)] mb-4" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
            {product.shortDescription}
          </p>

          {/* Price */}
          <div className="flex items-center gap-3 mb-8">
            {product.comparePrice && (
              <p className="price-text text-base text-[var(--color-lp-muted)] line-through">{formatPrice(product.comparePrice)}</p>
            )}
            <p className={`price-text text-xl ${product.comparePrice ? 'text-[var(--color-gold)]' : ''}`}>{formatPrice(product.price)}</p>
          </div>

          <div className="h-px bg-[var(--color-lp-border)] mb-6" />

          {/* Color selector */}
          {colors.length > 1 && (
            <div className="mb-6">
              <p className="label-caps mb-3">
                COLOR: <span className="text-[var(--color-lp-muted)]">{selectedColor}</span>
              </p>
              <div className="flex gap-2">
                {colors.map(c => (
                  <button
                    key={c.colorName}
                    onClick={() => handleColorChange(c.colorName)}
                    title={c.colorName}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColor === c.colorName ? 'border-[var(--color-lp-text)] scale-110' : 'border-[var(--color-lp-border)]'}`}
                    style={{ backgroundColor: c.colorHex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="label-caps">TALLA</p>
              <a href="https://wa.me/51913844708" target="_blank" rel="noopener noreferrer" className="label-caps text-[var(--color-gold)] hover:underline">
                Descubre tu talla
              </a>
            </div>
            <div className="flex gap-2 flex-wrap">
              {sizesForColor.map(v => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariantId(v.id)}
                  disabled={v.stock === 0}
                  className={`min-w-[3rem] h-10 px-3 border transition-all label-caps ${
                    selectedVariantId === v.id
                      ? 'border-[var(--color-lp-text)] bg-[var(--color-lp-text)] text-[var(--color-cream)]'
                      : v.stock === 0
                        ? 'border-[var(--color-lp-border)] text-[var(--color-lp-border)] cursor-not-allowed line-through'
                        : 'border-[var(--color-lp-border)] hover:border-[var(--color-lp-text)]'
                  }`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-3 mb-8">
            <button onClick={handleAddToCart} className="btn-lp-primary">
              AÑADIR A LA CESTA
            </button>
            <Link href="/checkout">
              <button className="btn-lp-outline mt-3">COMPRAR AHORA</button>
            </Link>
          </div>

          {/* Wishlist */}
          <button
            onClick={() => toggle(product.id)}
            className="flex items-center gap-2 mb-8"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.1em' }}
          >
            <Heart
              size={14}
              strokeWidth={1.5}
              className={has(product.id) ? 'fill-[var(--color-gold)] text-[var(--color-gold)]' : 'text-[var(--color-lp-muted)]'}
            />
            <span className={has(product.id) ? 'text-[var(--color-gold)]' : 'text-[var(--color-lp-muted)]'}>
              {has(product.id) ? 'EN WISH LIST' : '+ AÑADIR A LA WISH LIST'}
            </span>
          </button>

          <div className="h-px bg-[var(--color-lp-border)] mb-6" />

          {/* Accordions */}
          <div className="space-y-0">
            {accordions.map(acc => (
              <div key={acc.key} className="border-b border-[var(--color-lp-border)]">
                <button
                  onClick={() => setOpenAccordion(openAccordion === acc.key ? null : acc.key)}
                  className="flex items-center justify-between w-full py-4"
                >
                  <span className="label-caps">{acc.label}</span>
                  <span className="text-[var(--color-lp-muted)]" style={{ fontSize: '1rem', lineHeight: 1 }}>
                    {openAccordion === acc.key ? '−' : '+'}
                  </span>
                </button>
                {openAccordion === acc.key && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="pb-4"
                  >
                    <p className="text-[var(--color-lp-muted)] leading-relaxed whitespace-pre-line" style={{ fontSize: '0.8rem', letterSpacing: '0.04em', fontFamily: 'var(--font-body)' }}>
                      {acc.content}
                    </p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Share */}
          <div className="flex items-center gap-3 mt-6">
            <Share2 size={14} strokeWidth={1.5} className="text-[var(--color-lp-muted)]" />
            <span className="label-caps text-[var(--color-lp-muted)]">COMPARTIR</span>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${product.name} — Les Piccini`)}`} target="_blank" rel="noopener noreferrer" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">WA</a>
            <a href={`https://www.instagram.com/grecci.pe`} target="_blank" rel="noopener noreferrer" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">IG</a>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[var(--color-lp-border)]">
            {['PAGO SEGURO', 'COMPRA DONDE ESTÉS', 'CAMBIOS & GARANTÍAS'].map(badge => (
              <div key={badge} className="text-center">
                <p className="label-caps text-[var(--color-lp-muted)]" style={{ fontSize: '0.58rem' }}>{badge}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
