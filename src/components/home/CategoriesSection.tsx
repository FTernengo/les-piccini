'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'

const categories = [
  { label: 'New Arrivals', href: '/categoria/new-in', image: '/images/C4596A82-6B0A-4F14-B7F5-07316B21A5D6.webp' },
  { label: 'Swimwear', href: '/categoria/swimwear', image: '/images/IMG_0081.webp' },
  { label: 'Clothes', href: '/categoria/clothes', image: '/images/BB577F49-D134-4F71-933E-42903777720D.webp' },
  { label: 'Sale', href: '/categoria/sale', image: '/images/E4B2C1BF-89AC-4BD9-8C29-3E1E543B05D3.webp' },
]

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i as number) * 0.1 },
  }),
}

export default function CategoriesSection() {
  return (
    <section className="section-pad py-16 md:py-24">
      {/* Title */}
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 h-px bg-[var(--color-lp-border)]" />
        <h2 className="heading-display text-2xl md:text-3xl tracking-[0.15em]">CATEGORÍAS</h2>
        <div className="flex-1 h-px bg-[var(--color-lp-border)]" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.href}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <Link href={cat.href} className="group block relative overflow-hidden aspect-[3/4]">
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                className="object-cover img-zoom"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white label-caps-lg">{cat.label}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
