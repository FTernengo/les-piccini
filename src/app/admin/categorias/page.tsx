'use client'
import AdminLayout from '@/components/admin/AdminLayout'
import { categories, getSubcategories } from '@/lib/data/categories'
import { getProductsByCategory } from '@/lib/data/products'
import Image from 'next/image'
import { Plus } from 'lucide-react'

export default function AdminCategoriasPage() {
  const parents = categories.filter(c => c.parentId === null)

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-lp-muted)' }}>ADMIN</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.8rem', letterSpacing: '0.06em' }}>Categorías</h1>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[var(--color-lp-text)] text-[var(--color-cream)]"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            <Plus size={14} strokeWidth={1.5} /> Nueva Categoría
          </button>
        </div>

        <div className="space-y-4">
          {parents.map(parent => {
            const subs = getSubcategories(parent.id)
            return (
              <div key={parent.id} className="bg-white border border-[var(--color-lp-border)] p-6">
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[var(--color-lp-border)]">
                  <div className="relative w-14 h-18 bg-[var(--color-cream-dark)] flex-shrink-0" style={{ height: '4.5rem' }}>
                    <Image src={parent.imageUrl} alt={parent.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 600 }}>{parent.name}</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', color: 'var(--color-lp-muted)' }}>{parent.slug}</p>
                  </div>
                  <span className={`px-2 py-1 label-caps text-white`} style={{ fontSize: '0.52rem', backgroundColor: parent.active ? '#3A8C5A' : '#8C3A3A' }}>
                    {parent.active ? 'ACTIVA' : 'INACTIVA'}
                  </span>
                  <button className="label-caps text-[var(--color-gold)] hover:underline" style={{ fontSize: '0.62rem' }}>Editar</button>
                </div>

                {subs.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {subs.map(sub => {
                      const count = getProductsByCategory(sub.id).length
                      return (
                        <div key={sub.id} className="flex items-center gap-2 p-2 border border-[var(--color-lp-border)]">
                          <div className="relative w-8 h-10 bg-[var(--color-cream-dark)] flex-shrink-0">
                            <Image src={sub.imageUrl} alt={sub.name} fill className="object-cover" />
                          </div>
                          <div>
                            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 500 }}>{sub.name}</p>
                            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', color: 'var(--color-lp-muted)' }}>{count} prods</p>
                          </div>
                        </div>
                      )
                    })}
                    <button className="flex items-center justify-center gap-2 p-2 border border-dashed border-[var(--color-lp-border)] text-[var(--color-lp-muted)] hover:border-[var(--color-lp-text)] hover:text-[var(--color-lp-text)] transition-colors">
                      <Plus size={12} strokeWidth={1.5} />
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem' }}>Agregar</span>
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </AdminLayout>
  )
}
