'use client'
import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem('lp-popup-seen')
    if (!seen) {
      const t = setTimeout(() => setIsOpen(true), 2000)
      return () => clearTimeout(t)
    }
  }, [])

  const close = () => {
    setIsOpen(false)
    sessionStorage.setItem('lp-popup-seen', 'true')
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(close, 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/40"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[61] w-[90vw] max-w-md bg-[var(--color-cream)] p-10 relative"
          >
            <button onClick={close} className="absolute top-5 right-5 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors">
              <X size={18} strokeWidth={1.5} />
            </button>

            {submitted ? (
              <div className="text-center py-8">
                <p className="heading-display text-2xl mb-3">¡Bienvenida!</p>
                <p className="text-[var(--color-lp-muted)] label-caps">TU DESCUENTO LLEGARÁ EN BREVE</p>
              </div>
            ) : (
              <>
                <p className="label-caps text-[var(--color-gold)] mb-2 text-center">EXCLUSIVO PARA TI</p>
                <h2 className="heading-display text-2xl md:text-3xl text-center mb-2">
                  Obtén un 15% de descuento
                </h2>
                <p className="text-center text-[var(--color-lp-muted)] mb-8" style={{ fontSize: '0.78rem', letterSpacing: '0.06em', fontFamily: 'var(--font-body)' }}>
                  en tu primer pedido al suscribirte
                </p>

                <form onSubmit={submit} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Nombre"
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      className="bg-[var(--color-cream-dark)] border border-[var(--color-lp-border)] px-4 py-3 w-full outline-none focus:border-[var(--color-gold)] transition-colors"
                      style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Apellido"
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      className="bg-[var(--color-cream-dark)] border border-[var(--color-lp-border)] px-4 py-3 w-full outline-none focus:border-[var(--color-gold)] transition-colors"
                      style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}
                      required
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="bg-[var(--color-cream-dark)] border border-[var(--color-lp-border)] px-4 py-3 w-full outline-none focus:border-[var(--color-gold)] transition-colors"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}
                    required
                  />
                  <button type="submit" className="btn-lp-primary">ÚNETE</button>
                </form>
                <p className="text-center text-[var(--color-lp-muted)] mt-4" style={{ fontSize: '0.62rem', letterSpacing: '0.1em', fontFamily: 'var(--font-body)' }}>
                  *Aplican T&C
                </p>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
