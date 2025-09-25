"use client"

import { Car, Clock, MapPin, Check } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
export default function ServicesSection() {
  const { t } = useLanguage()

  return (
    <section className="w-full bg-gray-50 dark:bg-gray-900 py-8 md:py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mb-4 hover:scale-110 transition-all duration-500 cursor-pointer">
            {t("services.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-300 dark:text-gray-400">
            Her ihtiyacınıza güvenilir yolculuk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden text-center">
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

          <div className="group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden text-center">
            {/* Pulsing dot animation */}
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto hover:rotate-12 hover:scale-110 transition-all duration-500">
              <MapPin className="h-8 w-8 text-white hover:text-blue-100 transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white hover:scale-105 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all duration-300">{t("services.cityTours")}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm hover:scale-105 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-300">{t("services.cityToursDesc")}</p>
          </div>

          <div className="group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden text-center">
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

      <div className="container px-4 md:px-6 mx-auto mt-8">
        <div className="bg-gray-900 dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mb-4">
              {t("services.premiumFleet")}
            </h3>
            <p className="text-lg text-gray-300 dark:text-gray-400">
              Bakımlı Mercedes-Benz ile konforlu yolculuk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Feature Cards */}
          <div className="space-y-4">
            {/* Feature Cards */}
            <div className="group bg-gray-800 dark:bg-gray-700 p-4 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                  <Car className="h-6 w-6 text-white" />
                </div>
                <span className="text-white font-medium hover:scale-105 transition-all duration-300">
                  Lüks Mercedes-Benz Araçlar
                </span>
              </div>
            </div>

            <div className="group bg-gray-800 dark:bg-gray-700 p-4 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    <path d="M16 6c0-2.21-1.79-4-4-4S8 3.79 8 6s1.79 4 4 4 4-1.79 4-4z"/>
                    <path d="M20 6c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4 4-1.79 4-4z"/>
                  </svg>
                </div>
                <span className="text-white font-medium hover:scale-105 transition-all duration-300">
                  Profesyonel ve güler yüzlü şoförler
                </span>
              </div>
            </div>

            <div className="group bg-gray-800 dark:bg-gray-700 p-4 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"/>
                  </svg>
                </div>
                <span className="text-white font-medium hover:scale-105 transition-all duration-300">
                  Klimalı ve temiz iç mekân
                </span>
              </div>
            </div>

            {/* Neden Elit Taxi Section */}
            <div className="group bg-orange-50 dark:bg-orange-900/20 p-6 rounded-lg mt-8 hover:scale-105 transition-all duration-300">
              <h4 className="text-lg font-semibold text-yellow-400 mb-4 flex items-center gap-2 hover:scale-105 transition-all duration-300">
                <span className="w-2 h-2 bg-yellow-400 rounded-full hover:scale-110 transition-all duration-300"></span>
                Neden Elit Taxi?
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <Check className="h-3 w-3 text-white hover:text-green-300 transition-colors duration-300" />
                  </div>
                  <span className="text-gray-300 text-sm hover:scale-105 hover:text-white hover:font-medium transition-all duration-300">
                    Lisanslı ve sigortalı hizmet
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <Check className="h-3 w-3 text-white hover:text-green-300 transition-colors duration-300" />
                  </div>
                  <span className="text-gray-300 text-sm hover:scale-105 hover:text-white hover:font-medium transition-all duration-300">
                    Şeffaf, sabit fiyatlandırma
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <Check className="h-3 w-3 text-white hover:text-green-300 transition-colors duration-300" />
                  </div>
                  <span className="text-gray-300 text-sm hover:scale-105 hover:text-white hover:font-medium transition-all duration-300">
                    Anında WhatsApp rezervasyon
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="flex justify-center">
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
