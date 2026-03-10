'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function PromoBanner() {
  return (
    <section className="section-pad py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="relative overflow-hidden h-80 md:h-96"
      >
        <Image
          src="/images/BB577F49-D134-4F71-933E-42903777720D.webp"
          alt="Chompa Merino Terracota"
          fill
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        <div className="absolute inset-0 flex items-center section-pad">
          <div className="text-white max-w-sm">
            <p className="label-caps text-[var(--color-gold-light)] mb-3">NUEVA TEMPORADA</p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 300,
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                letterSpacing: '0.08em',
                lineHeight: 1.15,
              }}
            >
              Merino & Alpaca
            </h2>
            <p className="mt-3 text-white/80" style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', letterSpacing: '0.06em' }}>
              Piezas statement para el frío. Edición limitada.
            </p>
            <Link
              href="/categoria/chompas-y-sweaters"
              className="inline-block mt-6 text-white border border-white/70 px-6 py-3 hover:bg-white hover:text-[var(--color-lp-text)] transition-all duration-300"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
            >
              DESCUBRIR
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
