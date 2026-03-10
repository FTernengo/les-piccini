'use client'
import { motion } from 'framer-motion'
import { Leaf, Sparkles, Heart, Shield } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: 'Fibras Naturales',
    description: 'Algodón, lino, merino y alpaca peruanos. Sin sintéticos. El cuerpo lo nota.',
  },
  {
    icon: Sparkles,
    title: 'Edición Limitada',
    description: 'Cada tela es irrepetible. Cada pieza, única. No producimos en masa.',
  },
  {
    icon: Heart,
    title: 'Piezas Statement',
    description: 'El punto focal del outfit. Diseñadas para ser el centro de atención.',
  },
  {
    icon: Shield,
    title: 'Hecho en Perú',
    description: 'Producción local, comercio justo. Apoyamos a artesanos peruanos.',
  },
]

export default function BrandValues() {
  return (
    <section className="section-pad py-20 md:py-28 bg-[var(--color-lp-text)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="label-caps text-[var(--color-gold)] mb-4">NUESTRA ESENCIA</p>
        <h2
          className="text-[var(--color-cream)]"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '0.08em' }}
        >
          Por qué Les Piccini
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-12 h-12 mx-auto mb-5 border border-[var(--color-gold)] flex items-center justify-center">
              <v.icon size={20} strokeWidth={1} className="text-[var(--color-gold)]" />
            </div>
            <p className="label-caps text-[var(--color-cream)] mb-3">{v.title}</p>
            <p className="text-[#7A7369] leading-relaxed" style={{ fontSize: '0.78rem', letterSpacing: '0.04em', fontFamily: 'var(--font-body)' }}>
              {v.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
