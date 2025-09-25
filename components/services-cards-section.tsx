"use client"

import { Car, Clock, MapPin } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useState, useEffect, useRef } from "react"

export default function ServicesCardsSection() {
  const { t } = useLanguage()
  const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set())
  const titleRef = useRef<HTMLDivElement>(null)
  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null)
  const card3Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const elements = [
        { ref: titleRef, id: 'title' },
        { ref: card1Ref, id: 'card1' },
        { ref: card2Ref, id: 'card2' },
        { ref: card3Ref, id: 'card3' }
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
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-8 md:py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div 
          ref={titleRef}
          className={`text-center mb-8 transition-all duration-1000 ${
            visibleElements.has('title') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mb-4 hover:scale-110 transition-all duration-500 cursor-pointer">
            {t("services.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-300 dark:text-gray-400">
            {t("services.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div 
            ref={card1Ref}
            className={`group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden text-center ${
              visibleElements.has('card1') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Pulsing dot animation */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center mb-4 mx-auto hover:rotate-12 hover:scale-110 transition-all duration-500">
              <Car className="h-8 w-8 text-white hover:text-orange-100 transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white hover:scale-105 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all duration-300">
              {t("services.airportTransfers")}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-300">{t("services.airportDesc")}</p>
          </div>

          <div 
            ref={card2Ref}
            className={`group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden text-center ${
              visibleElements.has('card2') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            {/* Pulsing dot animation */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto hover:rotate-12 hover:scale-110 transition-all duration-500">
              <MapPin className="h-8 w-8 text-white hover:text-blue-100 transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white hover:scale-105 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all duration-300">{t("services.cityTours")}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-300">{t("services.cityToursDesc")}</p>
          </div>

          <div 
            ref={card3Ref}
            className={`group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden text-center ${
              visibleElements.has('card3') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            {/* Pulsing dot animation */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-4 mx-auto hover:rotate-12 hover:scale-110 transition-all duration-500">
              <Clock className="h-8 w-8 text-white hover:text-green-100 transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white hover:scale-105 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all duration-300">{t("services.availability")}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-300">{t("services.availabilityDesc")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
