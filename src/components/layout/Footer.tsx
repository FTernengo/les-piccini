import Link from 'next/link'
import { Instagram, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[var(--color-lp-text)] text-[var(--color-cream)]">
      <div className="section-pad py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">

          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="heading-brand text-lg tracking-[0.25em] text-[var(--color-gold)] mb-4">
              LES PICCINI
            </h2>
            <p className="text-[var(--color-lp-muted)] text-xs leading-relaxed tracking-wide">
              Fibras naturales peruanas.<br />
              Edición limitada.<br />
              Cada pieza es irrepetible.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.instagram.com/grecci.pe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-lp-muted)] hover:text-[var(--color-gold)] transition-colors"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href="https://wa.me/51913844708"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-lp-muted)] hover:text-[var(--color-gold)] transition-colors"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Clothes */}
          <div>
            <p className="label-caps text-[var(--color-gold)] mb-4">Clothes</p>
            <ul className="space-y-3">
              {['Camisas', 'Blusas y Tops', 'Vestidos y Camisones', 'Sacos y Chalecos', 'Pantalones y Faldas', 'Chompas y Sweaters'].map(c => (
                <li key={c}>
                  <Link
                    href={`/categoria/clothes`}
                    className="text-[var(--color-lp-muted)] hover:text-[var(--color-cream)] transition-colors"
                    style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="label-caps text-[var(--color-gold)] mb-4">Información</p>
            <ul className="space-y-3">
              {[
                { label: 'Nosotros', href: '/nosotros' },
                { label: 'New In', href: '/categoria/new-in' },
                { label: 'Sale', href: '/categoria/sale' },
                { label: 'Swimwear', href: '/categoria/swimwear' },
                { label: 'Mi Cuenta', href: '/cuenta' },
              ].map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--color-lp-muted)] hover:text-[var(--color-cream)] transition-colors"
                    style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label-caps text-[var(--color-gold)] mb-4">Contacto</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/51913844708"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-lp-muted)] hover:text-[var(--color-cream)] transition-colors"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}
                >
                  WhatsApp: +51 913 844 708
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/grecci.pe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-lp-muted)] hover:text-[var(--color-cream)] transition-colors"
                  style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}
                >
                  @grecci.pe
                </a>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-[#2A2420]">
              <p className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.68rem', letterSpacing: '0.12em' }}>
                POLÍTICA DE CAMBIOS
              </p>
              <p className="text-[var(--color-lp-muted)] mt-2 leading-relaxed" style={{ fontSize: '0.68rem', letterSpacing: '0.05em' }}>
                Cambios hasta 7 días de recibido el pedido. Prenda sin uso, con etiquetas.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2A2420] section-pad py-6">
        <p className="text-[var(--color-lp-muted)] text-center" style={{ fontSize: '0.62rem', letterSpacing: '0.15em' }}>
          © 2025 LES PICCINI · HECHO EN PERÚ CON FIBRAS NATURALES
        </p>
      </div>
    </footer>
  )
}
