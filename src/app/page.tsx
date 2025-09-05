'use client'

import { useState, lazy, Suspense } from 'react'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'

// Lazy load heavy components
const AboutSection = lazy(() => import('@/components/AboutSection'))
const PortfolioSection = lazy(() => import('@/components/PortfolioSection'))
const FeaturedGiftingSection = lazy(() => import('@/components/FeaturedGiftingSection'))
const TestimonialsSection = lazy(() => import('@/components/TestimonialsSection'))
const ContactSection = lazy(() => import('@/components/ContactSection'))
const AIGiftSelector = lazy(() => import('@/components/AIGiftSelector'))

// Loading component
const SectionLoader = () => (
  <div className="py-20 flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
)

export default function Home() {
  const [isGiftSelectorOpen, setIsGiftSelectorOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <HeroSection />
      <ServicesSection />
      
      <Suspense fallback={<SectionLoader />}>
        <AboutSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <PortfolioSection />
      </Suspense>
      
      
      <Suspense fallback={<SectionLoader />}>
        <FeaturedGiftingSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <TestimonialsSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <ContactSection />
      </Suspense>
      
      <Footer />
      <FloatingCTA onGiftSelectorOpen={() => setIsGiftSelectorOpen(true)} />
      
      <Suspense fallback={null}>
        <AIGiftSelector 
          isOpen={isGiftSelectorOpen} 
          onClose={() => setIsGiftSelectorOpen(false)} 
        />
      </Suspense>
    </main>
  )
}