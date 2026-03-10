'use client'
import Link from 'next/link'
import { Search, ShoppingBag, User, Menu } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { useUIStore } from '@/lib/store/uiStore'

export default function Header() {
  const totalItems = useCartStore(s => s.totalItems)
  const openCart = useCartStore(s => s.openCart)
  const openMobileMenu = useUIStore(s => s.openMobileMenu)
  const openSearch = useUIStore(s => s.openSearch)

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar">
        DELIVERY GRATIS POR COMPRAS MAYORES A S/. 250
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-40 bg-[var(--color-cream)] border-b border-[var(--color-lp-border)]">
        <div className="relative flex items-center justify-between h-16 px-4 md:px-8 lg:px-16">

          {/* Mobile: hamburger left */}
          <button
            onClick={openMobileMenu}
            className="md:hidden p-1 text-[var(--color-lp-text)]"
            aria-label="Abrir menú"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>

          {/* Desktop: nav left */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/categoria/clothes" className="nav-link">Clothes</Link>
            <Link href="/categoria/swimwear" className="nav-link">Swimwear</Link>
            <Link href="/categoria/new-in" className="nav-link">New In</Link>
            <Link href="/categoria/sale" className="nav-link">Sale</Link>
          </nav>

          {/* Logo center */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 heading-brand text-xl tracking-[0.25em] text-[var(--color-lp-text)] hover:text-[var(--color-gold)] transition-colors"
          >
            LES PICCINI
          </Link>

          {/* Icons right */}
          <div className="flex items-center gap-4">
            <button
              onClick={openSearch}
              className="p-1 text-[var(--color-lp-text)] hover:text-[var(--color-gold)] transition-colors"
              aria-label="Buscar"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <Link
              href="/cuenta"
              className="hidden md:block p-1 text-[var(--color-lp-text)] hover:text-[var(--color-gold)] transition-colors"
              aria-label="Mi cuenta"
            >
              <User size={18} strokeWidth={1.5} />
            </Link>
            <button
              onClick={openCart}
              className="relative p-1 text-[var(--color-lp-text)] hover:text-[var(--color-gold)] transition-colors"
              aria-label="Carrito"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {totalItems() > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-gold)] text-white rounded-full flex items-center justify-center"
                  style={{ fontSize: '0.55rem', fontFamily: 'var(--font-body)' }}>
                  {totalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
