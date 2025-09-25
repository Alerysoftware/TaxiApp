"use client"

import { Car, Check } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import { useState, useEffect, useRef } from "react"

export default function PremiumFleetSection() {
  const { t } = useLanguage()
  const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set())
  const titleRef = useRef<HTMLDivElement>(null)
  const feature1Ref = useRef<HTMLDivElement>(null)
  const feature2Ref = useRef<HTMLDivElement>(null)
  const feature3Ref = useRef<HTMLDivElement>(null)
  const whyElitRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const elements = [
        { ref: titleRef, id: 'title' },
        { ref: feature1Ref, id: 'feature1' },
        { ref: feature2Ref, id: 'feature2' },
        { ref: feature3Ref, id: 'feature3' },
        { ref: whyElitRef, id: 'whyElit' },
        { ref: imageRef, id: 'image' }
      ]

      elements.forEach(({ ref, id }) => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect()
          const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > 0
          
          if (isVisible) {
            setVisibleElements(prev => new Set([...prev, id]))
          }
        }
      })
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="w-full bg-gradient-to-br from-white via-yellow-50 to-orange-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-8 md:py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="bg-white/90 dark:bg-gray-900 rounded-lg p-6 shadow-lg border border-gray-200/50 dark:border-gray-800/50">
          <div 
            ref={titleRef}
            className={`text-center mb-8 transition-all duration-1000 ${
              visibleElements.has('title') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mb-4">
              {t("services.premiumFleet")}
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {t("services.premiumDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Feature Cards */}
            <div className="space-y-4">
              {/* Feature Cards */}
              <div 
                ref={feature1Ref}
                className={`group bg-gray-100/80 dark:bg-gray-800 p-4 rounded-lg hover:bg-gray-200/80 dark:hover:bg-gray-700 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 ${
                  visibleElements.has('feature1') 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <Car className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-gray-800 dark:text-white font-medium hover:scale-105 transition-all duration-300">
                    {t("services.luxuryVehicles")}
                  </span>
                </div>
              </div>

              <div 
                ref={feature2Ref}
                className={`group bg-gray-100/80 dark:bg-gray-800 p-4 rounded-lg hover:bg-gray-200/80 dark:hover:bg-gray-700 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 ${
                  visibleElements.has('feature2') 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      <path d="M16 6c0-2.21-1.79-4-4-4S8 3.79 8 6s1.79 4 4 4 4-1.79 4-4z"/>
                      <path d="M20 6c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4 4-1.79 4-4z"/>
                    </svg>
                  </div>
                  <span className="text-gray-800 dark:text-white font-medium hover:scale-105 transition-all duration-300">
                    {t("services.professionalDrivers")}
                  </span>
                </div>
              </div>

              <div 
                ref={feature3Ref}
                className={`group bg-gray-100/80 dark:bg-gray-800 p-4 rounded-lg hover:bg-gray-200/80 dark:hover:bg-gray-700 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 ${
                  visibleElements.has('feature3') 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"/>
                    </svg>
                  </div>
                  <span className="text-gray-800 dark:text-white font-medium hover:scale-105 transition-all duration-300">
                    {t("services.airConditioned")}
                  </span>
                </div>
              </div>

              {/* Neden Elit Taxi Section */}
              <div 
                ref={whyElitRef}
                className={`group bg-orange-50 dark:bg-orange-950/30 p-6 rounded-lg mt-8 hover:scale-105 transition-all duration-300 ${
                  visibleElements.has('whyElit') 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: '800ms' }}
              >
                <h4 className="text-lg font-semibold text-yellow-600 dark:text-yellow-400 mb-4 flex items-center gap-2 hover:scale-105 transition-all duration-300">
                  <span className="w-2 h-2 bg-yellow-500 dark:bg-yellow-400 rounded-full hover:scale-110 transition-all duration-300"></span>
                  {t("services.whyEliteTaxi")}
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 hover:rotate-12 hover:scale-110 transition-all duration-300">
                      <Check className="h-3 w-3 text-white hover:text-green-300 transition-colors duration-300" />
                    </div>
                    <span className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-800 dark:hover:text-white hover:font-medium transition-all duration-300">
                      {t("services.licensedService")}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 hover:rotate-12 hover:scale-110 transition-all duration-300">
                      <Check className="h-3 w-3 text-white hover:text-green-300 transition-colors duration-300" />
                    </div>
                    <span className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-800 dark:hover:text-white hover:font-medium transition-all duration-300">
                      {t("services.transparentPricing")}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 hover:rotate-12 hover:scale-110 transition-all duration-300">
                      <Check className="h-3 w-3 text-white hover:text-green-300 transition-colors duration-300" />
                    </div>
                    <span className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-800 dark:hover:text-white hover:font-medium transition-all duration-300">
                      {t("services.instantWhatsapp")}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column - Image */}
            <div 
              ref={imageRef}
              className={`flex justify-center transition-all duration-1000 ${
                visibleElements.has('image') 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-8'
              }`}
              style={{ transitionDelay: '1000ms' }}
            >
              <div className="group w-full max-w-md">
                <div className="relative overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src="/images/JetTaxi.jpg"
                    alt="Mercedes-Benz E-Class - Üst düzey konfor ve güvenlik"
                    width={400}
                    height={600}
                    className="w-full h-auto group-hover:scale-110 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
