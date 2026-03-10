'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Hero image */}
      <Image
        src="/images/D23ADB6C-65DB-4464-BBEC-7E6427DBD39C.webp"
        alt="Les Piccini — Fibras naturales peruanas"
        fill
        priority
        className="object-cover object-top"
      />

      {/* Warm gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/30" />

      {/* Logo overlay */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
      >
        <h1
          className="text-white"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 300,
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
            letterSpacing: '0.3em',
            textShadow: '0 2px 20px rgba(0,0,0,0.15)',
            lineHeight: 1,
          }}
        >
          LES PICCINI
        </h1>
        <p
          className="text-white/90 mt-3"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          Fibras naturales · Edición limitada
        </p>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
      >
        <Link
          href="/productos"
          className="text-white border border-white/70 px-8 py-3 hover:bg-white hover:text-[var(--color-lp-text)] transition-all duration-300"
          style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
        >
          VER COLECCIÓN
        </Link>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} strokeWidth={1} className="text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
