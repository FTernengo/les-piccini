'use client'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore, FREE_SHIPPING_THRESHOLD } from '@/lib/store/cartStore'
import { formatPrice } from '@/lib/utils'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore()
  const sub = subtotal()
  const progressToFreeShipping = Math.min((sub / FREE_SHIPPING_THRESHOLD) * 100, 100)
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - sub, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/30"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[var(--color-cream)] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-lp-border)]">
              <h2 className="label-caps-lg">CESTA</h2>
              <button onClick={closeCart}>
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="px-6 py-4 bg-[var(--color-cream-dark)]">
              {remaining > 0 ? (
                <p className="text-center mb-2" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', fontFamily: 'var(--font-body)' }}>
                  Por compras mayores a {formatPrice(FREE_SHIPPING_THRESHOLD)} obtienes envío gratis
                </p>
              ) : (
                <p className="text-center mb-2 text-[var(--color-gold)]" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', fontFamily: 'var(--font-body)' }}>
                  ¡Tienes envío gratis! 🎉
                </p>
              )}
              <div className="w-full h-0.5 bg-[var(--color-lp-border)]">
                <div
                  className="h-full bg-[var(--color-gold)] transition-all duration-500"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <p className="text-[var(--color-lp-muted)] label-caps">Tu cesta está vacía</p>
                  <button onClick={closeCart} className="btn-lp-outline" style={{ width: 'auto', padding: '0.75rem 2rem' }}>
                    CONTINUAR COMPRANDO
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map(item => (
                    <div key={item.variantId} className="flex gap-4">
                      <div className="relative w-20 h-24 flex-shrink-0 overflow-hidden bg-[var(--color-cream-dark)]">
                        <Image
                          src={item.imageUrl}
                          alt={item.productName}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="heading-display text-sm mb-1">{item.productName}</p>
                        <p className="text-[var(--color-lp-muted)] mb-1" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', fontFamily: 'var(--font-body)' }}>
                          {item.colorName} · {item.size}
                        </p>
                        <p className="price-text text-sm">{formatPrice(item.price)}</p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-[var(--color-lp-border)]">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[var(--color-cream-dark)] transition-colors"
                            >
                              <Minus size={12} strokeWidth={1.5} />
                            </button>
                            <span className="w-8 text-center" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-body)' }}>{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[var(--color-cream-dark)] transition-colors"
                            >
                              <Plus size={12} strokeWidth={1.5} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.variantId)}
                            className="p-1 text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)] transition-colors"
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-[var(--color-lp-border)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="label-caps">SUBTOTAL — {items.reduce((s, i) => s + i.quantity, 0)} ARTÍCULOS</span>
                  <span className="price-text text-base font-medium">{formatPrice(sub)}</span>
                </div>
                <Link href="/checkout" onClick={closeCart}>
                  <button className="btn-lp-primary">IR AL CHECKOUT</button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
