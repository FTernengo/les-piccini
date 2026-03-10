'use client'
import AdminLayout from '@/components/admin/AdminLayout'
import { products } from '@/lib/data/products'
import { categories } from '@/lib/data/categories'
import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import { useState } from 'react'
import { Search, Plus } from 'lucide-react'

export default function AdminProductosPage() {
  const [query, setQuery] = useState('')
  const [filterCat, setFilterCat] = useState('')

  const filtered = products.filter(p => {
    const matchQ = !query || p.name.toLowerCase().includes(query.toLowerCase())
    const matchC = !filterCat || p.categoryId === filterCat
    return matchQ && matchC
  })

  const getCatName = (id: string) => categories.find(c => c.id === id)?.name ?? '—'

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-lp-muted)' }}>ADMIN</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.8rem', letterSpacing: '0.06em' }}>Productos</h1>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[var(--color-lp-text)] text-[var(--color-cream)]"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            <Plus size={14} strokeWidth={1.5} /> Nuevo Producto
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-lp-muted)]" strokeWidth={1.5} />
            <input
              type="text" placeholder="Buscar productos..." value={query} onChange={e => setQuery(e.target.value)}
              className="w-full bg-white border border-[var(--color-lp-border)] pl-9 pr-4 py-2 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}
            />
          </div>
          <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
            className="bg-white border border-[var(--color-lp-border)] px-4 py-2 outline-none"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}>
            <option value="">Todas las categorías</option>
            {categories.filter(c => c.parentId !== null).map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white border border-[var(--color-lp-border)]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-lp-border)]">
                {['PRODUCTO', 'CATEGORÍA', 'PRECIO', 'STOCK', 'ESTADO', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.58rem', letterSpacing: '0.16em', color: 'var(--color-lp-muted)', fontWeight: 400 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const totalStock = p.variants.reduce((s, v) => s + v.stock, 0)
                return (
                  <tr key={p.id} className="border-b border-[var(--color-lp-border)] hover:bg-[var(--color-cream)] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-12 bg-[var(--color-cream-dark)] flex-shrink-0">
                          <Image src={p.images[0]?.url} alt={p.name} fill className="object-cover" />
                        </div>
                        <div>
                          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500 }}>{p.name}</p>
                          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', color: 'var(--color-lp-muted)' }}>{p.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem' }}>{getCatName(p.categoryId)}</td>
                    <td className="px-4 py-3 price-text text-sm">
                      {p.comparePrice && <span className="line-through text-[var(--color-lp-muted)] mr-2">{formatPrice(p.comparePrice)}</span>}
                      {formatPrice(p.price)}
                    </td>
                    <td className="px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem' }}>
                      <span className={totalStock <= 3 ? 'text-orange-600 font-medium' : ''}>{totalStock} uds</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-white label-caps`} style={{ fontSize: '0.52rem', backgroundColor: p.active ? '#3A8C5A' : '#8C3A3A' }}>
                        {p.active ? 'ACTIVO' : 'BORRADOR'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="label-caps text-[var(--color-gold)] hover:underline" style={{ fontSize: '0.62rem' }}>Editar</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  )
}
