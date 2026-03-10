'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/lib/types'
import { mockCredentials, findUserByEmail } from '@/lib/data/users'

interface AuthStore {
  user: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isAdmin: () => boolean
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,

      login: async (email, password) => {
        await new Promise(r => setTimeout(r, 600)) // simulate latency
        const expectedPassword = mockCredentials[email]
        if (!expectedPassword || expectedPassword !== password) {
          return { success: false, error: 'Email o contraseña incorrectos' }
        }
        const user = findUserByEmail(email)
        if (!user) return { success: false, error: 'Usuario no encontrado' }
        set({ user })
        return { success: true }
      },

      logout: () => set({ user: null }),

      isAdmin: () => get().user?.role === 'admin',
    }),
    { name: 'les-piccini-auth' }
  )
)
