import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/lib/data/products'
import { formatPrice } from '@/lib/utils'

export const metadata: Metadata = { title: 'Todos los Productos' }

export default function ProductosPage() {
  const active = products.filter(p => p.active)
  return (
    <div className="section-pad py-12">
      <div className="mb-10">
        <p className="label-caps text-[var(--color-lp-muted)] mb-2">TIENDA</p>
        <h1 className="heading-display text-3xl md:text-5xl">Todos los Productos</h1>
        <div className="h-px bg-[var(--color-lp-border)] mt-6" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {active.map(product => (
          <Link key={product.id} href={`/productos/${product.slug}`} className="group">
            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-cream-dark)] mb-4">
              <Image
                src={product.images[0]?.url}
                alt={product.name}
                fill
                className="object-cover img-zoom"
              />
              {product.images[1] && (
                <Image
                  src={product.images[1].url}
                  alt={product.name}
                  fill
                  className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              )}
              <div className="absolute top-3 left-3 flex flex-col gap-1">
                {product.tags.includes('new_in') && (
                  <span className="bg-[var(--color-lp-text)] text-[var(--color-cream)] px-2 py-0.5" style={{ fontSize: '0.55rem', letterSpacing: '0.15em', fontFamily: 'var(--font-body)' }}>NEW</span>
                )}
                {product.tags.includes('sale') && (
                  <span className="bg-[var(--color-gold)] text-white px-2 py-0.5" style={{ fontSize: '0.55rem', letterSpacing: '0.15em', fontFamily: 'var(--font-body)' }}>SALE</span>
                )}
              </div>
            </div>
            <p className="heading-display text-sm mb-1">{product.name}</p>
            <p className="price-text text-xs text-[var(--color-lp-muted)] mb-1">{product.shortDescription}</p>
            <div className="flex items-center gap-2">
              {product.comparePrice && (
                <p className="price-text text-sm text-[var(--color-lp-muted)] line-through">{formatPrice(product.comparePrice)}</p>
              )}
              <p className={`price-text text-sm ${product.comparePrice ? 'text-[var(--color-gold)]' : ''}`}>{formatPrice(product.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
