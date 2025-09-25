"use client"

import Link from "next/link"
import { ArrowLeft, MessageCircle, Phone, MapPin, Clock } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useEffect, useState, useRef } from "react"
import LoadingScreen from "@/components/loading-screen"

export default function ContactPage() {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(true)
  const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set())
  const titleRef = useRef<HTMLDivElement>(null)
  const methodsRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      const elements = [
        { ref: titleRef, id: 'title' },
        { ref: methodsRef, id: 'methods' },
        { ref: infoRef, id: 'info' },
        { ref: servicesRef, id: 'services' }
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
              {t("contact.backToHome")}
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
            {t("contact.title")}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Contact Methods */}
            <div 
              ref={methodsRef}
              className={`group bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 ${
                visibleElements.has('methods') 
                  ? 'opacity-100 translate-x-0 scale-100' 
                  : 'opacity-0 -translate-x-8 scale-95'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <h2 className="text-xl font-bold mb-4 text-center text-gray-900 dark:text-white group-hover:scale-105 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-all duration-300">
                {t("contact.methods")}
              </h2>

              <div className="space-y-4">
                {/* WhatsApp Button */}
                <div className="text-center group/whatsapp">
                  <h3 className="text-lg font-semibold mb-2 flex items-center justify-center gap-2 text-gray-900 dark:text-white group-hover/whatsapp:scale-105 transition-all duration-300">
                    <MessageCircle className="h-5 w-5 text-green-500 group-hover/whatsapp:rotate-12 group-hover/whatsapp:scale-110 transition-all duration-300" />
                    {t("contact.whatsapp")}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm group-hover/whatsapp:text-gray-700 dark:group-hover/whatsapp:text-gray-200 transition-colors duration-300">
                    {t("contact.whatsappDesc")}
                  </p>
                  <a
                    href="https://wa.me/905338806808"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/30"
                  >
                    <MessageCircle className="h-4 w-4 group-hover/btn:rotate-12 group-hover/btn:scale-110 transition-all duration-300" />
                    <span className="group-hover/btn:font-bold transition-all duration-300">
                      {t("contact.openWhatsapp")}
                    </span>
                  </a>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                  {/* Phone Button */}
                  <div className="text-center group/phone">
                    <h3 className="text-lg font-semibold mb-2 flex items-center justify-center gap-2 text-gray-900 dark:text-white group-hover/phone:scale-105 transition-all duration-300">
                      <Phone className="h-5 w-5 text-yellow-500 group-hover/phone:rotate-12 group-hover/phone:scale-110 transition-all duration-300" />
                      {t("contact.phoneCall")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm group-hover/phone:text-gray-700 dark:group-hover/phone:text-gray-200 transition-colors duration-300">
                      {t("contact.phoneDesc")}
                    </p>
                    <a
                      href="tel:+905338806808"
                      className="group/btn inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/30"
                    >
                      <Phone className="h-4 w-4 group-hover/btn:rotate-12 group-hover/btn:scale-110 transition-all duration-300" />
                      <span className="group-hover/btn:font-bold transition-all duration-300">
                        {t("contact.callNow")}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div 
              ref={infoRef}
              className={`group bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 ${
                visibleElements.has('info') 
                  ? 'opacity-100 translate-x-0 scale-100' 
                  : 'opacity-0 translate-x-8 scale-95'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              <h2 className="text-xl font-bold mb-4 text-center text-gray-900 dark:text-white group-hover:scale-105 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-all duration-300">
                {t("contact.information")}
              </h2>

              <div className="space-y-4">
                <div className="group/item flex items-start gap-3 hover:scale-105 transition-all duration-300">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-500/20 rounded-full flex items-center justify-center group-hover/item:rotate-12 group-hover/item:scale-110 transition-all duration-300">
                    <Phone className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover/item:text-yellow-600 dark:group-hover/item:text-yellow-400 transition-colors duration-300">
                      {t("contact.phoneNumber")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm group-hover/item:text-gray-700 dark:group-hover/item:text-gray-200 transition-colors duration-300">
                      {t("common.phone")}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 group-hover/item:text-gray-600 dark:group-hover/item:text-gray-300 transition-colors duration-300">
                      {t("contact.available247")}
                    </p>
                  </div>
                </div>

                <div className="group/item flex items-start gap-3 hover:scale-105 transition-all duration-300">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-500/20 rounded-full flex items-center justify-center group-hover/item:rotate-12 group-hover/item:scale-110 transition-all duration-300">
                    <MapPin className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover/item:text-yellow-600 dark:group-hover/item:text-yellow-400 transition-colors duration-300">
                      {t("contact.location")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm group-hover/item:text-gray-700 dark:group-hover/item:text-gray-200 transition-colors duration-300">
                      İskele, Gazimağusa
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm group-hover/item:text-gray-700 dark:group-hover/item:text-gray-200 transition-colors duration-300">
                      {t("contact.cyprus")}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 group-hover/item:text-gray-600 dark:group-hover/item:text-gray-300 transition-colors duration-300">
                      {t("contact.licensePlate")}
                    </p>
                  </div>
                </div>

                <div className="group/item flex items-start gap-3 hover:scale-105 transition-all duration-300">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-500/20 rounded-full flex items-center justify-center group-hover/item:rotate-12 group-hover/item:scale-110 transition-all duration-300">
                    <Clock className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover/item:text-yellow-600 dark:group-hover/item:text-yellow-400 transition-colors duration-300">
                      {t("contact.operatingHours")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm group-hover/item:text-gray-700 dark:group-hover/item:text-gray-200 transition-colors duration-300">
                      {t("contact.service247")}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 group-hover/item:text-gray-600 dark:group-hover/item:text-gray-300 transition-colors duration-300">
                      {t("contact.availableEveryDay")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services Overview */}
          <div 
            ref={servicesRef}
            className={`group bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg mt-4 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 ${
              visibleElements.has('services') 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-8 scale-95'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <h2 className="text-xl font-bold mb-4 text-center text-gray-900 dark:text-white group-hover:scale-105 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-all duration-300">
              {t("contact.servicesOverview")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center group/vip">
                <h3 className="text-lg font-semibold mb-2 text-yellow-600 dark:text-yellow-500 group-hover/vip:scale-105 transition-all duration-300">
                  {t("contact.vipServices")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm group-hover/vip:text-gray-700 dark:group-hover/vip:text-gray-200 transition-colors duration-300">
                  {t("contact.vipDesc")}
                </p>
              </div>
              <div className="text-center group/taxi">
                <h3 className="text-lg font-semibold mb-2 text-gray-700 dark:text-gray-300 group-hover/taxi:scale-105 transition-all duration-300">
                  {t("contact.taxiServices")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm group-hover/taxi:text-gray-700 dark:group-hover/taxi:text-gray-200 transition-colors duration-300">
                  {t("contact.taxiDesc")}
                </p>
              </div>
            </div>

            <div className="text-center mt-4">
              <Link
                href="/services"
                className="group/btn inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/30"
              >
                <span className="group-hover/btn:font-bold transition-all duration-300">
                  {t("contact.viewAllServices")}
                </span>
              </Link>
            </div>
          </div>

          
        </div>
      </div>
        </>
      )}
    </div>
  )
}
