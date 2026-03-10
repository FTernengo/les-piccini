'use client'
import Link from 'next/link'
import { X, ChevronRight, Instagram, MessageCircle, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/lib/store/uiStore'
import { useState } from 'react'

const clothesSubcats = [
  { label: 'Camisas', slug: 'camisas' },
  { label: 'Blusas y Tops', slug: 'blusas-y-tops' },
  { label: 'Vestidos y Camisones', slug: 'vestidos-y-camisones' },
  { label: 'Sacos y Chalecos', slug: 'sacos-y-chalecos' },
  { label: 'Pantalones y Faldas', slug: 'pantalones-y-faldas' },
  { label: 'Chompas y Sweaters', slug: 'chompas-y-sweaters' },
  { label: 'Bolsos y Accesorios', slug: 'bolsos-y-accesorios' },
]

const swimwearSubcats = [
  { label: 'Bikinis', slug: 'bikinis' },
  { label: 'Enterizos', slug: 'enterizos' },
]

export default function MobileMenuDrawer() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore()
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggle = (section: string) =>
    setOpenSection(prev => (prev === section ? null : section))

  const handleLink = () => {
    closeMobileMenu()
    setOpenSection(null)
  }

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/30"
            onClick={closeMobileMenu}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 bottom-0 z-50 w-80 bg-[var(--color-cream)] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-lp-border)]">
              <Link href="/" onClick={handleLink} className="heading-brand text-base tracking-[0.2em]">
                LES PICCINI
              </Link>
              <button onClick={closeMobileMenu} className="p-1">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Nav */}
            <nav className="px-6 py-4">
              {/* Clothes */}
              <div>
                <button
                  onClick={() => toggle('clothes')}
                  className="flex items-center justify-between w-full py-4 border-b border-[var(--color-lp-border)]"
                >
                  <span className="label-caps-lg">Clothes</span>
                  <ChevronRight
                    size={14}
                    strokeWidth={1.5}
                    className={`transition-transform ${openSection === 'clothes' ? 'rotate-90' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openSection === 'clothes' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      {clothesSubcats.map(s => (
                        <Link
                          key={s.slug}
                          href={`/categoria/${s.slug}`}
                          onClick={handleLink}
                          className="block py-3 pl-4 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                          style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Swimwear */}
              <div>
                <button
                  onClick={() => toggle('swimwear')}
                  className="flex items-center justify-between w-full py-4 border-b border-[var(--color-lp-border)]"
                >
                  <span className="label-caps-lg">Swimwear</span>
                  <ChevronRight
                    size={14}
                    strokeWidth={1.5}
                    className={`transition-transform ${openSection === 'swimwear' ? 'rotate-90' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openSection === 'swimwear' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      {swimwearSubcats.map(s => (
                        <Link
                          key={s.slug}
                          href={`/categoria/${s.slug}`}
                          onClick={handleLink}
                          className="block py-3 pl-4 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                          style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Direct links */}
              {[
                { label: 'New In', href: '/categoria/new-in' },
                { label: 'Sale', href: '/categoria/sale' },
                { label: 'Pre Orden', href: '/categoria/pre-orden' },
              ].map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleLink}
                  className="block py-4 border-b border-[var(--color-lp-border)] label-caps-lg hover:text-[var(--color-gold)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              {/* Secondary */}
              <div className="mt-6 space-y-4">
                <Link
                  href="/nosotros"
                  onClick={handleLink}
                  className="flex items-center gap-2 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                  style={{ fontSize: '0.72rem', letterSpacing: '0.12em' }}
                >
                  <span>NOSOTROS</span>
                </Link>
                <a
                  href="https://wa.me/51913844708"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                  style={{ fontSize: '0.72rem', letterSpacing: '0.12em' }}
                >
                  <MessageCircle size={14} strokeWidth={1.5} />
                  <span>WHATSAPP</span>
                </a>
                <Link
                  href="/puntos-de-venta"
                  onClick={handleLink}
                  className="flex items-center gap-2 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                  style={{ fontSize: '0.72rem', letterSpacing: '0.12em' }}
                >
                  <MapPin size={14} strokeWidth={1.5} />
                  <span>PUNTOS DE VENTA</span>
                </Link>
                <a
                  href="https://www.instagram.com/grecci.pe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                  style={{ fontSize: '0.72rem', letterSpacing: '0.12em' }}
                >
                  <Instagram size={14} strokeWidth={1.5} />
                  <span>@GRECCI.PE</span>
                </a>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
