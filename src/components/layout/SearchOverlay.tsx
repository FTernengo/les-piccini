'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/lib/store/uiStore'
import { searchProducts, getFeaturedProducts } from '@/lib/data/products'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useUIStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const featured = getFeaturedProducts()

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      return
    }
    setResults(searchProducts(query))
  }, [query])

  useEffect(() => {
    if (!isSearchOpen) setQuery('')
  }, [isSearchOpen])

  const displayProducts = query.length >= 2 ? results : featured

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[var(--color-cream)]"
        >
          {/* Header */}
          <div className="flex items-center gap-4 px-6 py-5 border-b border-[var(--color-lp-border)]">
            <Search size={18} strokeWidth={1.5} className="text-[var(--color-lp-muted)]" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar prendas..."
              className="flex-1 bg-transparent text-[var(--color-lp-text)] placeholder-[var(--color-lp-muted)] outline-none"
              style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 300 }}
            />
            <button onClick={closeSearch}>
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Results */}
          <div className="section-pad py-8 overflow-y-auto max-h-[calc(100vh-80px)]">
            <p className="label-caps text-[var(--color-lp-muted)] mb-6">
              {query.length >= 2 ? `${results.length} RESULTADO${results.length !== 1 ? 'S' : ''}` : 'PRODUCTOS RECOMENDADOS'}
            </p>

            {displayProducts.length === 0 && query.length >= 2 && (
              <p className="text-[var(--color-lp-muted)] heading-display text-xl">
                Sin resultados para "{query}"
              </p>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {displayProducts.map(product => (
                <Link
                  key={product.id}
                  href={`/productos/${product.slug}`}
                  onClick={closeSearch}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-cream-dark)] mb-3">
                    <Image
                      src={product.images[0]?.url}
                      alt={product.name}
                      fill
                      className="object-cover img-zoom"
                    />
                  </div>
                  <p className="heading-display text-sm mb-1">{product.name}</p>
                  <p className="price-text text-sm text-[var(--color-lp-muted)]">{formatPrice(product.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
