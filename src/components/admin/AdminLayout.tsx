'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Package, ShoppingCart, Users, Tag, LogOut } from 'lucide-react'
import { useAuthStore } from '@/lib/store/authStore'

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Productos', href: '/admin/productos', icon: Package },
  { label: 'Pedidos', href: '/admin/pedidos', icon: ShoppingCart },
  { label: 'Clientes', href: '/admin/clientes', icon: Users },
  { label: 'Categorías', href: '/admin/categorias', icon: Tag },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuthStore()

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center">
        <div className="text-center">
          <p className="heading-display text-2xl mb-4">Acceso Restringido</p>
          <p className="text-[var(--color-lp-muted)] mb-6" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}>
            Demo: admin@lespecini.com / Admin2024!
          </p>
          <Link href="/cuenta" className="btn-lp-primary" style={{ display: 'inline-block', width: 'auto', padding: '0.8rem 2rem' }}>
            INGRESAR
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#F5F0E8' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-[var(--color-lp-text)] text-[var(--color-cream)] flex flex-col">
        <div className="px-6 py-6 border-b border-[#2A2420]">
          <Link href="/" className="heading-brand text-sm tracking-[0.2em] text-[var(--color-gold)]">
            LES PICCINI
          </Link>
          <p className="label-caps text-[#7A7369] mt-1" style={{ fontSize: '0.58rem' }}>PANEL ADMIN</p>
        </div>

        <nav className="flex-1 px-3 py-4">
          {navItems.map(item => {
            const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 mb-1 transition-colors ${
                  active ? 'bg-[#2A2420] text-[var(--color-gold)]' : 'text-[#7A7369] hover:text-[var(--color-cream)] hover:bg-[#1F1C18]'
                }`}
                style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}
              >
                <item.icon size={16} strokeWidth={1.5} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="px-6 py-4 border-t border-[#2A2420]">
          <p className="text-[#7A7369] mb-3" style={{ fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>
            {user.firstName} {user.lastName}
          </p>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-[#7A7369] hover:text-[var(--color-cream)] transition-colors"
            style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}
          >
            <LogOut size={14} strokeWidth={1.5} />
            Salir
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
