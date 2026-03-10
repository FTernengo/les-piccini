'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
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

function LoginForm() {
  const { login } = useAuthStore()
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await login(email, password)
    setLoading(false)
    if (!res.success) setError(res.error ?? 'Error desconocido')
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center section-pad py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <h1 className="heading-display text-3xl text-center mb-8">Mi Cuenta</h1>

        <div className="flex border-b border-[var(--color-lp-border)] mb-8">
          {(['login', 'register'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 label-caps transition-colors ${tab === t ? 'border-b-2 border-[var(--color-lp-text)] text-[var(--color-lp-text)]' : 'text-[var(--color-lp-muted)]'}`}
              style={{ marginBottom: '-1px' }}
            >
              {t === 'login' ? 'INGRESAR' : 'REGISTRARSE'}
            </button>
          ))}
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email" placeholder="Email" required value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}
            />
            <input
              type="password" placeholder="Contraseña" required value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}
            />
            {error && <p className="text-red-600" style={{ fontSize: '0.78rem', fontFamily: 'var(--font-body)' }}>{error}</p>}
            <button type="submit" disabled={loading} className="btn-lp-primary">
              {loading ? 'INGRESANDO...' : 'INGRESAR'}
            </button>
            <p className="text-center text-[var(--color-lp-muted)]" style={{ fontSize: '0.68rem', fontFamily: 'var(--font-body)', letterSpacing: '0.06em' }}>
              Demo: cliente@test.com / Cliente2024!
            </p>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Nombre" required value={firstName} onChange={e => setFirstName(e.target.value)}
                className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              <input placeholder="Apellido" required value={lastName} onChange={e => setLastName(e.target.value)}
                className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            </div>
            <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            <input type="password" placeholder="Contraseña" required value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            <button type="submit" className="btn-lp-primary">CREAR CUENTA</button>
          </form>
        )}
      </motion.div>
    </div>
  )
}

export default function CuentaPage() {
  const { user, logout } = useAuthStore()

  if (!user) return <LoginForm />

  const orders = getOrdersByCustomer(user.id)

  return (
    <div className="section-pad py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-10 border-b border-[var(--color-lp-border)] pb-8">
        <div>
          <p className="label-caps text-[var(--color-gold)] mb-1">MI CUENTA</p>
          <h1 className="heading-display text-3xl">Hola, {user.firstName}</h1>
        </div>
        <button onClick={logout} className="btn-lp-outline" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>
          SALIR
        </button>
      </div>

      {/* Quick nav */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {[
          { label: 'Mis Pedidos', count: orders.length, href: '/cuenta/pedidos' },
          { label: 'Mi Perfil', count: null, href: '/cuenta/perfil' },
          { label: 'Wish List', count: null, href: '/cuenta/wishlist' },
        ].map(item => (
          <Link key={item.href} href={item.href}
            className="border border-[var(--color-lp-border)] p-6 hover:border-[var(--color-lp-text)] transition-colors group">
            <p className="label-caps mb-2 group-hover:text-[var(--color-gold)] transition-colors">{item.label}</p>
            {item.count !== null && (
              <p className="heading-display text-2xl">{item.count}</p>
            )}
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="label-caps-lg">ÚLTIMOS PEDIDOS</p>
          <Link href="/cuenta/pedidos" className="label-caps text-[var(--color-gold)] hover:underline">Ver todos</Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-[var(--color-lp-muted)]" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}>
            Aún no tienes pedidos.{' '}
            <Link href="/productos" className="underline">¡Empezar a comprar!</Link>
          </p>
        ) : (
          <div className="space-y-4">
            {orders.slice(0, 3).map(order => (
              <div key={order.id} className="border border-[var(--color-lp-border)] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="label-caps mb-1">{order.orderNumber}</p>
                    <p className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.72rem', fontFamily: 'var(--font-body)' }}>
                      {new Date(order.createdAt).toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className="px-3 py-1 label-caps text-white"
                      style={{ backgroundColor: STATUS_COLORS[order.status] ?? '#7A7369', fontSize: '0.58rem' }}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                    <p className="price-text text-sm">{formatPrice(order.total)}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {order.items.slice(0, 4).map(item => (
                    <div key={item.id} className="relative w-12 h-16 overflow-hidden bg-[var(--color-cream-dark)]">
                      <Image src={item.imageUrl} alt={item.productName} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
