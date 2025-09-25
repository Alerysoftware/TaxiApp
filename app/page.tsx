"use client"

import { useState, useEffect, useRef } from "react"
import HeroSection from "@/components/hero-section"
import ServicesCardsSection from "@/components/services-cards-section"
import PremiumFleetSection from "@/components/premium-fleet-section"
import LoadingScreen from "@/components/loading-screen"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const heroRef = useRef<HTMLElement>(null)
  const servicesCardsRef = useRef<HTMLElement>(null)
  const premiumFleetRef = useRef<HTMLElement>(null)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    // Hero section'ı hemen görünür yap
    setVisibleSections(prev => new Set([...prev, 'hero']))

    const handleScroll = () => {
      const sections = [
        { ref: servicesCardsRef, id: 'services-cards' },
        { ref: premiumFleetRef, id: 'premium-fleet' }
      ]

      sections.forEach(({ ref, id }) => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect()
          const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0
          
          if (isVisible) {
            setVisibleSections(prev => new Set([...prev, id]))
          }
        }
      })
    }

    // Initial check
    handleScroll()
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!isLoading && (
        <>
          <section ref={heroRef}>
            <HeroSection />
          </section>
          
          <section 
            ref={servicesCardsRef}
            className={`transition-all duration-1000 ${
              visibleSections.has('services-cards') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <ServicesCardsSection />
          </section>
          
          <section 
            ref={premiumFleetRef}
            className={`transition-all duration-1000 ${
              visibleSections.has('premium-fleet') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <PremiumFleetSection />
          </section>
        </>
      )}
    </main>
  )
}
