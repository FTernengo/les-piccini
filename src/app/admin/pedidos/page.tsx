'use client'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockOrders } from '@/lib/data/orders'
import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import { useState } from 'react'

const ALL_STATUSES = ['pending_payment', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled'] as const
type OrderStatus = typeof ALL_STATUSES[number]

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: 'Pendiente de pago',
  confirmed: 'Confirmado',
  preparing: 'En preparación',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
}
const STATUS_COLORS: Record<OrderStatus, string> = {
  pending_payment: '#C9A84C',
  confirmed: '#3A8C5A',
  preparing: '#3A5A8C',
  shipped: '#6B5A8C',
  delivered: '#1A1714',
  cancelled: '#8C3A3A',
}

export default function AdminPedidosPage() {
  const [filter, setFilter] = useState<string>('all')
  const [orderStatuses, setOrderStatuses] = useState<Record<string, OrderStatus>>(
    Object.fromEntries(mockOrders.map(o => [o.id, o.status as OrderStatus]))
  )

  const filtered = filter === 'all' ? mockOrders : mockOrders.filter(o => o.status === filter)

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-lp-muted)' }}>ADMIN</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.8rem', letterSpacing: '0.06em' }}>Pedidos</h1>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setFilter('all')}
            className={`px-3 py-2 label-caps transition-colors ${filter === 'all' ? 'bg-[var(--color-lp-text)] text-white' : 'border border-[var(--color-lp-border)] text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]'}`}
            style={{ fontSize: '0.58rem' }}>
            TODOS ({mockOrders.length})
          </button>
          {ALL_STATUSES.map(s => {
            const count = mockOrders.filter(o => o.status === s).length
            if (count === 0) return null
            return (
              <button key={s} onClick={() => setFilter(s)}
                className={`px-3 py-2 label-caps transition-colors ${filter === s ? 'text-white' : 'border border-[var(--color-lp-border)] text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]'}`}
                style={{ fontSize: '0.58rem', backgroundColor: filter === s ? STATUS_COLORS[s] : undefined }}>
                {STATUS_LABELS[s]} ({count})
              </button>
            )
          })}
        </div>

        <div className="space-y-4">
          {filtered.map(order => (
            <div key={order.id} className="bg-white border border-[var(--color-lp-border)] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', fontWeight: 600 }}>{order.orderNumber}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--color-lp-muted)' }}>
                    {order.customerName} · {order.customerEmail}
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'var(--color-lp-muted)' }}>
                    {new Date(order.createdAt).toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="price-text text-base">{formatPrice(order.total)}</p>
                  <select
                    value={orderStatuses[order.id]}
                    onChange={e => setOrderStatuses(prev => ({ ...prev, [order.id]: e.target.value as OrderStatus }))}
                    className="border border-[var(--color-lp-border)] px-3 py-2 outline-none text-white"
                    style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.1em',
                      backgroundColor: STATUS_COLORS[orderStatuses[order.id]],
                      textTransform: 'uppercase',
                    }}
                  >
                    {ALL_STATUSES.map(s => (
                      <option key={s} value={s} style={{ backgroundColor: STATUS_COLORS[s] }}>
                        {STATUS_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Items */}
              <div className="flex gap-3 pt-4 border-t border-[var(--color-lp-border)]">
                {order.items.map(item => (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="relative w-10 h-12 bg-[var(--color-cream-dark)]">
                      <Image src={item.imageUrl} alt={item.productName} fill className="object-cover" />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem' }}>{item.productName}</p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', color: 'var(--color-lp-muted)' }}>
                        {item.variantDetails.color} · {item.variantDetails.size} · ×{item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping */}
              <div className="mt-4 pt-3 border-t border-[var(--color-lp-border)]">
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--color-lp-muted)' }}>
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName} · {order.shippingAddress.address} {order.shippingAddress.number}, {order.shippingAddress.district}, {order.shippingAddress.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
