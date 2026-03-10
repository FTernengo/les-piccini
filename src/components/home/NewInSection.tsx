'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { getNewInProducts } from '@/lib/data/products'
import { formatPrice } from '@/lib/utils'
import { useWishlistStore } from '@/lib/store/wishlistStore'

export default function NewInSection() {
  const products = getNewInProducts()
  const { toggle, has } = useWishlistStore()

  return (
    <section className="section-pad py-16 md:py-24 bg-[var(--color-cream-dark)]">
      <div className="flex items-center justify-between mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="heading-display text-2xl md:text-4xl"
        >
          New In
        </motion.h2>
        <Link
          href="/categoria/new-in"
          className="nav-link hidden md:block"
        >
          Ver todo
        </Link>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="flex gap-4 overflow-x-auto md:overflow-visible md:grid md:grid-cols-4 pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
            viewport={{ once: true, margin: '-40px' }}
            className="flex-shrink-0 w-64 md:w-auto group"
          >
            <Link href={`/productos/${product.slug}`}>
              <div className="relative aspect-[3/4] overflow-hidden bg-white mb-4">
                <Image
                  src={product.images[0]?.url}
                  alt={product.name}
                  fill
                  className="object-cover img-zoom"
                />
                {/* Tags */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                  {product.tags.includes('new_in') && (
                    <span className="bg-[var(--color-lp-text)] text-[var(--color-cream)] px-2 py-0.5" style={{ fontSize: '0.55rem', letterSpacing: '0.15em', fontFamily: 'var(--font-body)' }}>
                      NEW
                    </span>
                  )}
                  {product.tags.includes('sale') && (
                    <span className="bg-[var(--color-gold)] text-white px-2 py-0.5" style={{ fontSize: '0.55rem', letterSpacing: '0.15em', fontFamily: 'var(--font-body)' }}>
                      SALE
                    </span>
                  )}
                </div>
                {/* Wishlist */}
                <button
                  onClick={(e) => { e.preventDefault(); toggle(product.id) }}
                  className="absolute top-3 right-3 w-8 h-8 bg-[var(--color-cream)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Plus
                    size={14}
                    strokeWidth={1.5}
                    className={has(product.id) ? 'text-[var(--color-gold)]' : ''}
                  />
                </button>
              </div>

              <p className="heading-display text-base mb-1">{product.name}</p>
              <div className="flex items-center gap-2">
                {product.comparePrice && (
                  <p className="price-text text-sm text-[var(--color-lp-muted)] line-through">
                    {formatPrice(product.comparePrice)}
                  </p>
                )}
                <p className={`price-text text-sm ${product.comparePrice ? 'text-[var(--color-gold)]' : 'text-[var(--color-lp-text)]'}`}>
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
