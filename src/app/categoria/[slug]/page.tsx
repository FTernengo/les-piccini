import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getSubcategories, categories } from '@/lib/data/categories'
import { getProductsByCategory, products } from '@/lib/data/products'
import { formatPrice } from '@/lib/utils'

export async function generateStaticParams() {
  return categories.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const cat = getCategoryBySlug(slug)
  return { title: cat?.name ?? 'Categoría' }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cat = getCategoryBySlug(slug)
  if (!cat) notFound()

  const subcats = getSubcategories(cat.id)

  // Get products: if category has subcategories, get products from all subcats; otherwise direct
  let catProducts = getProductsByCategory(cat.id)
  if (subcats.length > 0) {
    const subIds = subcats.map(s => s.id)
    catProducts = products.filter(p => p.active && subIds.includes(p.categoryId))
  }

  // Special cases
  if (cat.slug === 'new-in') {
    catProducts = products.filter(p => p.active && p.tags.includes('new_in'))
  }
  if (cat.slug === 'sale') {
    catProducts = products.filter(p => p.active && p.tags.includes('sale'))
  }

  return (
    <div className="section-pad py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8">
        <Link href="/" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">INICIO</Link>
        <span className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.65rem' }}>›</span>
        <span className="label-caps">{cat.name.toUpperCase()}</span>
      </div>

      <h1 className="heading-display text-3xl md:text-5xl mb-2">{cat.name}</h1>
      <p className="text-[var(--color-lp-muted)] mb-8" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', letterSpacing: '0.06em' }}>
        {catProducts.length} {catProducts.length === 1 ? 'producto' : 'productos'}
      </p>

      {/* Subcategory filter */}
      {subcats.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          {subcats.map(s => (
            <Link
              key={s.id}
              href={`/categoria/${s.slug}`}
              className="px-4 py-2 border border-[var(--color-lp-border)] hover:border-[var(--color-lp-text)] transition-colors label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]"
            >
              {s.name}
            </Link>
          ))}
        </div>
      )}

      <div className="h-px bg-[var(--color-lp-border)] mb-10" />

      {catProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="heading-display text-xl text-[var(--color-lp-muted)]">Sin productos en esta categoría</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {catProducts.map(product => (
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
              <div className="flex items-center gap-2">
                {product.comparePrice && (
                  <p className="price-text text-sm text-[var(--color-lp-muted)] line-through">{formatPrice(product.comparePrice)}</p>
                )}
                <p className={`price-text text-sm ${product.comparePrice ? 'text-[var(--color-gold)]' : ''}`}>{formatPrice(product.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
