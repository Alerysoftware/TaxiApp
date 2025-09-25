"use client"

import Image from "next/image"
import { Phone, MapPin, Star, Shield, Clock } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import Script from "next/script"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const { t } = useLanguage()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 100)
    
    return () => clearTimeout(timer)
  }, [])

  // JSON-LD Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Elite Taxi",
    "description": "Professional taxi service in Famagusta, Cyprus. Available 24/7 for all your transportation needs.",
    "url": "https://jettaxi.com",
    "telephone": "+905338806808",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "İskele",
      "addressRegion": "Gazimağusa",
      "addressCountry": "CY"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "35.3411",
      "longitude": "33.9197"
    },
    "openingHours": "Mo-Su 00:00-23:59",
    "priceRange": "$$",
    "currenciesAccepted": "EUR, TRY, USD",
    "paymentAccepted": "Cash, Credit Card",
    "serviceType": "Taxi Service",
    "areaServed": "Famagusta, Cyprus",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Taxi Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Airport Transfer",
            "description": "Reliable airport pickup and drop-off service"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "City Tours",
            "description": "Explore Cyprus with experienced drivers"
          }
        }
      ]
    },
    "sameAs": [
      "https://wa.me/905338806808"
    ]
  }

  return (
    <>
      {/* JSON-LD Structured Data */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      
      {/* Background Bubbles Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-yellow-400/20 dark:bg-yellow-400/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-orange-400/20 dark:bg-orange-400/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-yellow-500/20 dark:bg-yellow-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/10 dark:bg-orange-500/5 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-pink-400/15 dark:bg-pink-400/8 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-400/15 dark:bg-purple-400/8 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-3000"></div>
      </div>
      
      <section className="relative w-full bg-gradient-to-br from-white via-yellow-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 md:py-20 overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className={`space-y-8 order-2 lg:order-1 transition-all duration-1000 ${
              isLoaded 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-8'
            }`}>
              {/* Service Features */}
              <div className="flex flex-wrap gap-8 mb-8">
                
                
                  <div className="group flex items-center gap-4 hover:scale-105 transition-all duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/50">
                      <Shield className="h-6 w-6 text-white drop-shadow-lg" />
                    </div>
                    <span className="text-gray-700 dark:text-white text-sm font-medium group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300">{t("hero.licensed")}</span>
                  </div>
                  
                  <div className="group flex items-center gap-4 hover:scale-105 transition-all duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/50">
                      <Clock className="h-6 w-6 text-white drop-shadow-lg" />
                    </div>
                    <span className="text-gray-700 dark:text-white text-sm font-medium group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300">{t("hero.service24")}</span>
                  </div>
              </div>

              {/* Main Title */}
              <div className="space-y-4 group">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600 group-hover:from-yellow-300 group-hover:via-orange-400 group-hover:to-yellow-500 group-hover:scale-105 transition-all duration-500 cursor-pointer">
                  {t("hero.location")}
                  <span className="block text-4xl md:text-6xl mt-2">{t("hero.title")}</span>
                </h1>
                
                <p className="text-xl text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-white transition-colors duration-500 leading-relaxed">
                  {t("hero.description")}
                </p>
              </div>

              {/* Contact Information Cards */}
              <div className="space-y-4">
                {/* Phone Card */}
                <div className="group bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/90 dark:hover:bg-gray-700/80 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20 border border-gray-200/50 dark:border-gray-700/50 hover:border-yellow-500/30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/50">
                      <Phone className="h-6 w-6 text-white drop-shadow-lg" />
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-300">{t("hero.callUsNow")}</p>
                      <p className="text-gray-800 dark:text-white text-xl font-semibold group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300">{t("common.phone")}</p>
                    </div>
                  </div>
                </div>

                {/* Location Card */}
                <div className="group bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/90 dark:hover:bg-gray-700/80 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20 border border-gray-200/50 dark:border-gray-700/50 hover:border-yellow-500/30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/50">
                      <MapPin className="h-6 w-6 text-white drop-shadow-lg" />
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-300">{t("hero.locationAndLicense")}</p>
                      <p className="text-gray-800 dark:text-white text-lg font-semibold group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300">{t("common.location")}</p>
                      <p className="text-yellow-500 dark:text-yellow-400 text-sm font-medium group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300">{t("hero.licensedTaxi")}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="https://wa.me/905338806808"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/30 flex items-center justify-center gap-3"
                >
                  <Phone className="h-5 w-5 text-white group-hover:rotate-12 transition-transform duration-300" />
                  {t("hero.bookNow")}
                </a>
                
                <a
                  href="tel:+905338806808"
                  className="group border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/30 flex items-center justify-center gap-3"
                >
                  <Phone className="h-5 w-5 text-yellow-500 group-hover:text-white group-hover:rotate-12 transition-all duration-300" />
                  {t("hero.callUs")}
                </a>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className={`order-1 lg:order-2 flex justify-center lg:justify-end transition-all duration-1000 ${
              isLoaded 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-8'
            }`} style={{ transitionDelay: '200ms' }}>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 group-hover:scale-110"></div>
                <div className="relative w-full max-w-lg">
                  <Image
                    src="/images/JetTaxi.jpg"
                    alt="Jet Taxi Mercedes-Benz in front of Grand Sapphire"
                    width={1200}
                    height={1600}
                    className="w-full h-auto rounded-2xl shadow-2xl group-hover:scale-105 transition-all duration-500 group-hover:rotate-1"
                    priority
                    quality={90}
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Elite Service Badge */}
                  <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 group/badge">
                    {/* Glowing Light Effect */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400/30 to-orange-400/30 rounded-full blur-sm group-hover/badge:scale-110 group-hover/badge:blur-md transition-all duration-500"></div>
                    <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/50 to-orange-500/50 rounded-full blur-xs animate-pulse-slow group-hover/badge:scale-105 group-hover/badge:blur-sm transition-all duration-500"></div>
                    
                    {/* Main Badge */}
                    <div className="relative bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold px-2 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm shadow-lg transition-all duration-300 group-hover/badge:scale-110">
                      Elit Hizmet
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
