"use client"

import { useState } from "react"
import Image from "next/image"
import { Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import PhotoGalleryModal from "./photo-gallery-modal"
import { useLanguage } from "@/contexts/language-context"

export default function VipTaxiSection() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0)
  const { t } = useLanguage()

  // Real Vito taxi photos
  const vitoGallery = [
    {
      id: 1,
      src: "/images/vito-front-angle.jpg",
      alt: "Mercedes Vito VIP - Front Angle View",
      caption: "Mercedes Vito VIP - Profesyonel Görünüm",
      category: "VIP Taxi"
    },
    {
      id: 2,
      src: "/images/vito-front-side.jpg",
      alt: "Mercedes Vito VIP - Front Side View",
      caption: "Mercedes Vito VIP - Şık Tasarım",
      category: "VIP Taxi"
    },
    {
      id: 3,
      src: "/images/vito-residential.jpg",
      alt: "Mercedes Vito VIP - Residential Area",
      caption: "Mercedes Vito VIP - Şehir İçi Hizmet",
      category: "VIP Taxi"
    },
    {
      id: 4,
      src: "/images/vito-rear-side.jpg",
      alt: "Mercedes Vito VIP - Rear Side View",
      caption: "Mercedes Vito VIP - Arka Görünüm",
      category: "VIP Taxi"
    },
  ]

  const openGallery = (index = 0) => {
    setSelectedPhotoIndex(index)
    setIsGalleryOpen(true)
  }

  return (
    <div className="group">
      <div className="flex items-center gap-3 mb-6">
        <Crown className="h-7 w-7 text-yellow-500 hover:rotate-12 hover:scale-110 transition-all duration-300" />
        <h2 className="text-2xl font-bold hover:scale-105 hover:text-yellow-600 dark:hover:text-yellow-400 transition-all duration-300">
          {t("vip.title")}
        </h2>
      </div>

      {/* Single VIP Vito Card - Left Aligned with Darker Background */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="group/card bg-gradient-to-br from-yellow-600 to-yellow-700 dark:from-yellow-700/40 dark:to-yellow-800/50 rounded-lg p-6 border-2 border-yellow-500 dark:border-yellow-600/70 shadow-lg hover:shadow-2xl hover:shadow-yellow-500/30 transition-all duration-500">
          <div
            className="relative h-64 mb-4 rounded-lg overflow-hidden cursor-pointer group"
            onClick={() => openGallery(0)}
          >
            <Image
              src="/images/vito-front-angle.jpg"
              alt="Mercedes Vito VIP Taxi"
              fill
              className="object-cover transition-transform hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center">
              <div className="opacity-0 hover:opacity-100 transition-opacity bg-white px-3 py-2 rounded-full text-sm font-bold text-black shadow-lg">
                {t("taxi.clickGallery")} ({vitoGallery.length} {t("taxi.photos")})
              </div>
            </div>
          </div>

          <h3 className="font-bold text-xl mb-3 text-white hover:scale-105 hover:text-yellow-100 transition-all duration-300">
            Mercedes Vito VIP
          </h3>
          <p className="text-white mb-4 text-sm font-bold hover:text-yellow-100 transition-colors duration-300">
            {t("vip.vitoDesc1")}
          </p>

          <ul className="text-sm text-white space-y-2 mb-6 font-bold">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full hover:rotate-12 hover:scale-125 hover:bg-yellow-200 transition-all duration-300"></div>
              <span className="hover:scale-105 hover:text-yellow-100 transition-all duration-300">
                {t("vip.spaciousInterior")}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full hover:rotate-12 hover:scale-125 hover:bg-yellow-200 transition-all duration-300"></div>
              <span className="hover:scale-105 hover:text-yellow-100 transition-all duration-300">
                {t("vip.premiumComfort")}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full hover:rotate-12 hover:scale-125 hover:bg-yellow-200 transition-all duration-300"></div>
              <span className="hover:scale-105 hover:text-yellow-100 transition-all duration-300">
                {t("vip.airConditioning")}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full hover:rotate-12 hover:scale-125 hover:bg-yellow-200 transition-all duration-300"></div>
              <span className="hover:scale-105 hover:text-yellow-100 transition-all duration-300">
                {t("vip.professionalService")}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full hover:rotate-12 hover:scale-125 hover:bg-yellow-200 transition-all duration-300"></div>
              <span className="hover:scale-105 hover:text-yellow-100 transition-all duration-300">
                {t("vip.luggageSpace")}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full hover:rotate-12 hover:scale-125 hover:bg-yellow-200 transition-all duration-300"></div>
              <span className="hover:scale-105 hover:text-yellow-100 transition-all duration-300">
                {t("vip.largeCapacity")}
              </span>
            </li>
          </ul>

          <div className="flex gap-3">
            <Button
              className="group/btn bg-yellow-500 hover:bg-yellow-400 text-black flex-1 font-bold py-3 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/30"
              onClick={() => window.open("https://wa.me/905338806808", "_blank")}
            >
              <span className="group-hover/btn:font-extrabold transition-all duration-300">
                {t("vip.bookVip")}
              </span>
            </Button>
            <Button
              className="group/btn bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 px-4 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/30"
              onClick={() => window.open("tel:+905338806808")}
            >
              <span className="group-hover/btn:font-extrabold transition-all duration-300">
                {t("vip.call")}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Photo Gallery Modal */}
      {isGalleryOpen && (
        <PhotoGalleryModal
          images={vitoGallery}
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          initialIndex={selectedPhotoIndex}
        />
      )}
    </div>
  )
}
