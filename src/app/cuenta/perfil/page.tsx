'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useAuthStore } from '@/lib/store/authStore'

export default function PerfilPage() {
  const { user } = useAuthStore()
  const [saved, setSaved] = useState(false)

  if (!user) return (
    <div className="section-pad py-20 text-center">
      <Link href="/cuenta" className="btn-lp-primary" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2rem' }}>
        INGRESAR
      </Link>
    </div>
  )

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="section-pad py-12 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cuenta" className="label-caps text-[var(--color-lp-muted)] hover:text-[var(--color-lp-text)]">MI CUENTA</Link>
        <span className="text-[var(--color-lp-muted)]" style={{ fontSize: '0.65rem' }}>›</span>
        <span className="label-caps">MI PERFIL</span>
      </div>
      <h1 className="heading-display text-3xl mb-10">Mi Perfil</h1>

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <p className="label-caps mb-4">DATOS PERSONALES</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label-caps text-[var(--color-lp-muted)] block mb-2" style={{ fontSize: '0.62rem' }}>NOMBRE</label>
              <input defaultValue={user.firstName}
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            </div>
            <div>
              <label className="label-caps text-[var(--color-lp-muted)] block mb-2" style={{ fontSize: '0.62rem' }}>APELLIDO</label>
              <input defaultValue={user.lastName}
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="label-caps text-[var(--color-lp-muted)] block mb-2" style={{ fontSize: '0.62rem' }}>EMAIL</label>
              <input defaultValue={user.email} type="email"
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            </div>
            <div>
              <label className="label-caps text-[var(--color-lp-muted)] block mb-2" style={{ fontSize: '0.62rem' }}>TELÉFONO</label>
              <input defaultValue={user.phone}
                className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            </div>
          </div>
        </div>

        <div className="h-px bg-[var(--color-lp-border)]" />

        <div>
          <p className="label-caps mb-4">CAMBIAR CONTRASEÑA</p>
          <div className="space-y-3">
            <input type="password" placeholder="Contraseña actual"
              className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
            <input type="password" placeholder="Nueva contraseña"
              className="w-full bg-transparent border border-[var(--color-lp-border)] px-4 py-3 outline-none focus:border-[var(--color-lp-text)] transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem' }} />
          </div>
        </div>

        <button type="submit" className="btn-lp-primary">
          {saved ? '¡GUARDADO!' : 'GUARDAR CAMBIOS'}
        </button>
      </form>
    </div>
  )
}
