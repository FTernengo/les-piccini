'use client'
import { Toaster } from '@/components/ui/sonner'
import CartDrawer from './CartDrawer'
import MobileMenuDrawer from './MobileMenuDrawer'
import SearchOverlay from './SearchOverlay'
import WelcomePopup from './WelcomePopup'
import WhatsAppButton from './WhatsAppButton'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <CartDrawer />
      <MobileMenuDrawer />
      <SearchOverlay />
      <WelcomePopup />
      <WhatsAppButton />
      <Toaster />
    </>
  )
}
