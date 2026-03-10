import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Providers from '@/components/layout/Providers'

export const metadata: Metadata = {
  title: {
    default: 'Les Piccini — Fibras Naturales Peruanas',
    template: '%s | Les Piccini',
  },
  description: 'Moda peruana de edición limitada en fibras naturales. Algodón, lino, merino y alpaca. Cada pieza es irrepetible.',
  keywords: ['moda peruana', 'fibras naturales', 'lino', 'algodón', 'merino', 'alpaca', 'edición limitada'],
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'Les Piccini',
    title: 'Les Piccini — Fibras Naturales Peruanas',
    description: 'Moda peruana de edición limitada en fibras naturales.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
