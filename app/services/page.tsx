"use client"

import VipTaxiSection from "@/components/vip-taxi-section"
import RegularTaxiSection from "@/components/regular-taxi-section"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useEffect, useState, useRef } from "react"
import LoadingScreen from "@/components/loading-screen"

export default function ServicesPage() {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(true)
  const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set())
  const titleRef = useRef<HTMLDivElement>(null)
  const vipRef = useRef<HTMLDivElement>(null)
  const regularAndContactRef = useRef<HTMLDivElement>(null)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      const elements = [
        { ref: titleRef, id: 'title' },
        { ref: vipRef, id: 'vip' },
        { ref: regularAndContactRef, id: 'regularAndContact' }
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

    if (!isLoading) {
      handleScroll()
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [isLoading])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!isLoading && (
        <>
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-yellow-400/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-orange-400/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-yellow-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Back to Home Button */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 relative z-10">
        <div className="container mx-auto px-4 md:px-6 py-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-600 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="group-hover:font-medium transition-all duration-300">
              {t("servicesPage.backToHome")}
            </span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8 relative z-10">
        <div 
          ref={titleRef}
          className={`text-center mb-8 group transition-all duration-1000 ${
            visibleElements.has('title') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 group-hover:scale-105 transition-all duration-500 cursor-pointer">
            {t("servicesPage.title")}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
            {t("servicesPage.subtitle")}
          </p>
        </div>

        <div className="space-y-12">
          <div 
            ref={vipRef}
            className={`transition-all duration-1000 ${
              visibleElements.has('vip') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <VipTaxiSection />
          </div>
          
          <div 
            ref={regularAndContactRef}
            className={`space-y-12 transition-all duration-1000 ${
              visibleElements.has('regularAndContact') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <RegularTaxiSection />
            
            {/* Contact Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:shadow-yellow-500/20 transition-all duration-500">
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white hover:scale-105 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all duration-300">
                {t("servicesPage.needHelp")}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-300">
                {t("servicesPage.helpDesc")}
              </p>
              <div className="flex justify-center gap-4">
                <a
                  href="https://wa.me/905338806808"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 px-4 rounded-md transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/30"
                >
                  <span className="group-hover/btn:font-bold transition-all duration-300">
                    {t("servicesPage.whatsappUs")}
                  </span>
                </a>
                <a
                  href="tel:+905338806808"
                  className="group/btn border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium py-2 px-4 rounded-md transition-all duration-300 hover:scale-110 hover:shadow-lg"
                >
                  <span className="group-hover/btn:font-bold transition-all duration-300">
                    {t("servicesPage.call")}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  )
}
