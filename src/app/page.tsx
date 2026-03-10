import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import CategoriesSection from '@/components/home/CategoriesSection'
import NewInSection from '@/components/home/NewInSection'
import PromoBanner from '@/components/home/PromoBanner'
import BrandValues from '@/components/home/BrandValues'

export const metadata: Metadata = {
  title: 'Les Piccini — Fibras Naturales Peruanas',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <PromoBanner />
      <NewInSection />
      <BrandValues />
    </>
  )
}
