'use client'
import AdminLayout from '@/components/admin/AdminLayout'
import { products } from '@/lib/data/products'
import { mockOrders } from '@/lib/data/orders'
import { mockUsers } from '@/lib/data/users'
import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

const STATUS_LABELS: Record<string, string> = {
  pending_payment: 'Pendiente',
  confirmed: 'Confirmado',
  preparing: 'Preparando',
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

const KPI_STYLE = {
  label: { fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase' as const, color: 'var(--color-lp-muted)' },
  value: { fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '2rem', letterSpacing: '0.04em', color: 'var(--color-lp-text)' },
}

export default function AdminPage() {
  const totalRevenue = mockOrders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0)
  const activeProducts = products.filter(p => p.active).length
  const customers = mockUsers.filter(u => u.role === 'customer').length
  const todayOrders = mockOrders.filter(o => new Date(o.createdAt).toDateString() === new Date('2025-03-09').toDateString()).length

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-lp-muted)' }}>
            PANEL DE CONTROL
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.8rem', letterSpacing: '0.06em' }}>Dashboard</h1>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Pedidos Hoy', value: todayOrders },
            { label: 'Ingresos del Mes', value: formatPrice(totalRevenue) },
            { label: 'Productos Activos', value: activeProducts },
            { label: 'Clientes', value: customers },
          ].map(kpi => (
            <div key={kpi.label} className="border border-[var(--color-lp-border)] p-6 bg-white">
              <p style={KPI_STYLE.label}>{kpi.label}</p>
              <p style={KPI_STYLE.value} className="mt-2">{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Recent orders */}
        <div className="bg-white border border-[var(--color-lp-border)] p-6">
          <div className="flex items-center justify-between mb-6">
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              ÚLTIMOS PEDIDOS
            </p>
            <Link href="/admin/pedidos" className="label-caps text-[var(--color-gold)] hover:underline" style={{ fontSize: '0.62rem' }}>
              Ver todos
            </Link>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-lp-border)]">
                {['N° ORDEN', 'CLIENTE', 'ITEMS', 'TOTAL', 'ESTADO'].map(h => (
                  <th key={h} className="text-left pb-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.58rem', letterSpacing: '0.16em', color: 'var(--color-lp-muted)', fontWeight: 400 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockOrders.map(order => (
                <tr key={order.id} className="border-b border-[var(--color-lp-border)] hover:bg-[var(--color-cream)] transition-colors">
                  <td className="py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 500 }}>
                    {order.orderNumber}
                  </td>
                  <td className="py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem' }}>
                    {order.customerName}
                  </td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      {order.items.slice(0, 2).map(item => (
                        <div key={item.id} className="relative w-8 h-10 bg-[var(--color-cream-dark)]">
                          <Image src={item.imageUrl} alt={item.productName} fill className="object-cover" />
                        </div>
                      ))}
                      {order.items.length > 2 && (
                        <div className="w-8 h-10 bg-[var(--color-cream-dark)] flex items-center justify-center" style={{ fontSize: '0.58rem', fontFamily: 'var(--font-body)' }}>
                          +{order.items.length - 2}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 price-text text-sm">{formatPrice(order.total)}</td>
                  <td className="py-3">
                    <span
                      className="px-2 py-1 text-white"
                      style={{ backgroundColor: STATUS_COLORS[order.status], fontSize: '0.55rem', letterSpacing: '0.1em', fontFamily: 'var(--font-body)' }}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  )
}
