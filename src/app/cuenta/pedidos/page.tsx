'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useAuthStore } from '@/lib/store/authStore'
import { getOrdersByCustomer } from '@/lib/data/orders'
import { formatPrice } from '@/lib/utils'

const STATUS_LABELS: Record<string, string> = {
  pending_payment: 'Pendiente de pago',
  confirmed: 'Confirmado',
  preparing: 'En preparación',
  shipped: 'Enviado',
  delivered: 'Entregado',
  cancelled: 'Cancelado',
}
const STATUS_COLORS: Record<string, string> = {
  pending_payment: '#C9A84C',
  confirmed: '#3A8C5A',
  preparing: '#3A5A8C',
  shipped: '#6B5A8C',
  delivered: '#1A1714',
  cancelled: '#8C3A3A',
}

const STATUS_STEPS = ['pending_payment', 'confirmed', 'preparing', 'shipped', 'delivered']

export default function PedidosPage() {
  const { user } = useAuthStore()
  if (!user) return (
    <div className="section-pad py-20 text-center">
      <p className="heading-display text-xl mb-4">Necesitas ingresar a tu cuenta</p>
      <Link href="/cuenta" className="btn-lp-primary" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2rem' }}>
        INGRESAR
      </Link>
    </div>
  )

  const orders = getOrdersByCustomer(user.id)

  return (
    <div className="section-pad py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cuenta" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">MI CUENTA</Link>
        <span className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.65rem' }}>›</span>
        <span className="label-caps">MIS PEDIDOS</span>
      </div>
      <h1 className="heading-display text-3xl mb-8">Mis Pedidos</h1>

      {orders.length === 0 ? (
        <p className="text-[var(--color-lp-muted)]" style={{ fontFamily: 'var(--font-body)' }}>
          Sin pedidos aún. <Link href="/productos" className="underline">Ir a la tienda</Link>
        </p>
      ) : (
        <div className="space-y-8">
          {orders.map(order => {
            const stepIndex = STATUS_STEPS.indexOf(order.status)
            return (
              <div key={order.id} className="border border-[var(--color-lp-border)] p-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pb-4 border-b border-[var(--color-lp-border)]">
                  <div>
                    <p className="label-caps text-lg mb-1">{order.orderNumber}</p>
                    <p className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.72rem', fontFamily: 'var(--font-body)' }}>
                      {new Date(order.createdAt).toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className="inline-block px-3 py-1 label-caps text-white mb-2"
                      style={{ backgroundColor: STATUS_COLORS[order.status] ?? '#7A7369', fontSize: '0.58rem' }}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                    <p className="price-text text-base">{formatPrice(order.total)}</p>
                  </div>
                </div>

                {/* Progress */}
                {order.status !== 'cancelled' && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      {STATUS_STEPS.map((s, i) => (
                        <div key={s} className="flex-1 flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full border-2 mb-1 ${i <= stepIndex ? 'bg-[var(--color-gold)] border-[var(--color-gold)]' : 'bg-transparent border-[var(--color-lp-border)]'}`} />
                          <p className="label-caps text-center hidden md:block" style={{ fontSize: '0.5rem', color: i <= stepIndex ? 'var(--color-lp-text)' : 'var(--color-lp-muted)' }}>
                            {STATUS_LABELS[s]}
                          </p>
                          {i < STATUS_STEPS.length - 1 && (
                            <div className={`absolute h-0.5 w-full ${i < stepIndex ? 'bg-[var(--color-gold)]' : 'bg-[var(--color-lp-border)]'}`} />
                          )}
                        </div>
                      ))}
                    </div>
                    {order.trackingNumber && (
                      <p className="text-[var(--color-lp-muted)] mt-2" style={{ fontSize: '0.72rem', fontFamily: 'var(--font-body)' }}>
                        Tracking: <strong>{order.trackingNumber}</strong>
                      </p>
                    )}
                  </div>
                )}

                {/* Items */}
                <div className="space-y-3">
                  {order.items.map(item => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="relative w-16 h-20 flex-shrink-0 bg-[var(--color-cream-dark)]">
                        <Image src={item.imageUrl} alt={item.productName} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="heading-display text-sm">{item.productName}</p>
                        <p className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>
                          {item.variantDetails.color} · {item.variantDetails.size} · ×{item.quantity}
                        </p>
                      </div>
                      <p className="price-text text-sm">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
