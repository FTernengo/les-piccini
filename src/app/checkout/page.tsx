'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCartStore } from '@/lib/store/cartStore'
import { formatPrice, generateOrderNumber } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore()
  const [confirmed, setConfirmed] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [form, setForm] = useState({
    email: '', phone: '', newsletter: false,
    documentType: 'dni', documentNumber: '',
    firstName: '', lastName: '', company: '',
    address: '', number: '', reference: '',
    city: 'Lima', district: '',
  })

  const sub = subtotal()
  const shipping = sub >= 250 ? 0 : 15
  const total = sub + shipping

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const num = generateOrderNumber()
    setOrderNumber(num)
    clearCart()
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <div className="section-pad py-20 max-w-2xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="w-16 h-16 border border-[var(--color-gold)] mx-auto mb-8 flex items-center justify-center">
            <span style={{ fontSize: '1.5rem', color: 'var(--color-gold)' }}>✓</span>
          </div>
          <p className="label-caps text-[var(--color-gold)] mb-4">PEDIDO CONFIRMADO</p>
          <h1 className="heading-display text-3xl md:text-4xl mb-6">¡Gracias por tu compra!</h1>
          <p className="text-[var(--color-lp-muted)] mb-2" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
            Pedido <strong>{orderNumber}</strong>
          </p>
          <div className="bg-[var(--color-cream-dark)] p-6 mt-8 text-left">
            <p className="label-caps mb-4">INSTRUCCIONES DE PAGO</p>
            <p className="text-[var(--color-lp-muted)] leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}>
              Para confirmar tu pedido, realiza la transferencia por el monto de <strong>{formatPrice(total)}</strong> a:
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}>BCP: <strong>193-987654321-0-12</strong></p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem' }}>Yape / Plin: <strong>+51 913 844 708</strong></p>
            </div>
            <p className="text-[var(--color-lp-muted)] mt-4" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem' }}>
              Envía tu comprobante al WhatsApp +51 913 844 708 con el número de pedido {orderNumber}.
            </p>
          </div>
          <Link href="/" className="inline-block mt-8 btn-lp-primary" style={{ width: 'auto', padding: '1rem 2.5rem' }}>
            SEGUIR COMPRANDO
          </Link>
        </motion.div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="section-pad py-20 text-center">
        <p className="heading-display text-2xl mb-6">Tu cesta está vacía</p>
        <Link href="/productos" className="btn-lp-primary" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2.5rem' }}>
          IR A LA TIENDA
        </Link>
      </div>
    )
  }

  return (
    <div className="section-pad py-12">
      <h1 className="heading-display text-3xl mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contact */}
          <div>
            <p className="label-caps-lg mb-4">CONTACTO</p>
            <div className="space-y-3">
              <input
                type="email" placeholder="Email o teléfono" required
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}
              />
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.newsletter} onChange={e => setForm(f => ({ ...f, newsletter: e.target.checked }))} className="accent-[var(--color-gold)]" />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.06em' }}>Enviarme novedades y ofertas</span>
              </label>
            </div>
          </div>

          {/* Shipping */}
          <div>
            <p className="label-caps-lg mb-4">ENTREGA</p>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <select value={form.documentType} onChange={e => setForm(f => ({ ...f, documentType: e.target.value }))}
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }}>
                  <option value="dni">DNI</option>
                  <option value="ruc">RUC</option>
                </select>
                <input placeholder="Número" value={form.documentNumber} onChange={e => setForm(f => ({ ...f, documentNumber: e.target.value }))} required
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Nombre" required value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
                <input placeholder="Apellido" required value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              </div>
              <input placeholder="Empresa (opcional)" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              <div className="grid grid-cols-3 gap-3">
                <input placeholder="Dirección" required value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                  className="col-span-2 bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
                <input placeholder="N°" required value={form.number} onChange={e => setForm(f => ({ ...f, number: e.target.value }))}
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              </div>
              <input placeholder="Referencia (opcional)" value={form.reference} onChange={e => setForm(f => ({ ...f, reference: e.target.value }))}
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Ciudad" required value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
                <input placeholder="Distrito" required value={form.district} onChange={e => setForm(f => ({ ...f, district: e.target.value }))}
                  className="bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
              </div>
            </div>
          </div>

          <button type="submit" className="btn-lp-primary">CONFIRMAR PEDIDO</button>
        </form>

        {/* Order summary */}
        <div className="lg:pl-8 lg:border-l lg:border-[var(--color-lp-border)]">
          <p className="label-caps-lg mb-6">RESUMEN</p>
          <div className="space-y-4 mb-8">
            {items.map(item => (
              <div key={item.variantId} className="flex gap-4">
                <div className="relative w-16 h-20 bg-[var(--color-cream-dark)] flex-shrink-0">
                  <Image src={item.imageUrl} alt={item.productName} fill className="object-cover" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[var(--color-lp-muted)] text-white rounded-full flex items-center justify-center" style={{ fontSize: '0.6rem' }}>
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="heading-display text-sm">{item.productName}</p>
                  <p className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.7rem', fontFamily: 'var(--font-body)' }}>
                    {item.colorName} · {item.size}
                  </p>
                </div>
                <p className="price-text text-sm">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--color-lp-border)] pt-4 space-y-3">
            <div className="flex justify-between">
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem' }}>Subtotal</span>
              <span className="price-text text-sm">{formatPrice(sub)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem' }}>Envío</span>
              <span className="price-text text-sm">{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
            </div>
            <div className="border-t border-[var(--color-lp-border)] pt-3 flex justify-between">
              <span className="label-caps">TOTAL</span>
              <span className="price-text text-base font-medium">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
