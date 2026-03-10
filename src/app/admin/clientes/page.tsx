'use client'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockUsers } from '@/lib/data/users'
import { mockOrders } from '@/lib/data/orders'
import { formatPrice } from '@/lib/utils'

export default function AdminClientesPage() {
  const customers = mockUsers.filter(u => u.role === 'customer')

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--color-lp-muted)' }}>ADMIN</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.8rem', letterSpacing: '0.06em' }}>Clientes</h1>
        </div>

        <div className="bg-white border border-[var(--color-lp-border)]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-lp-border)]">
                {['CLIENTE', 'EMAIL', 'PEDIDOS', 'GASTO TOTAL', 'REGISTRO'].map(h => (
                  <th key={h} className="text-left px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.58rem', letterSpacing: '0.16em', color: 'var(--color-lp-muted)', fontWeight: 400 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map(u => {
                const userOrders = mockOrders.filter(o => o.customerId === u.id && o.status !== 'cancelled')
                const totalSpent = userOrders.reduce((s, o) => s + o.total, 0)
                return (
                  <tr key={u.id} className="border-b border-[var(--color-lp-border)] hover:bg-[var(--color-cream)] transition-colors">
                    <td className="px-4 py-3">
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500 }}>
                        {u.firstName} {u.lastName}
                      </p>
                    </td>
                    <td className="px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-lp-muted)' }}>
                      {u.email}
                    </td>
                    <td className="px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}>
                      {userOrders.length}
                    </td>
                    <td className="px-4 py-3 price-text text-sm">{formatPrice(totalSpent)}</td>
                    <td className="px-4 py-3" style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--color-lp-muted)' }}>
                      {new Date(u.createdAt).toLocaleDateString('es-PE', { year: 'numeric', month: 'short', day: 'numeric' })}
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
