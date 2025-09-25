"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/contexts/language-context"

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true)
  const { t } = useLanguage()

  useEffect(() => {
    // 2 saniye sonra loading ekranını kapat
    const timer = setTimeout(() => {
      setIsVisible(false)
      // Animasyon bittikten sonra callback'i çağır
      setTimeout(onComplete, 500)
    }, 2000)

    return () => clearTimeout(timer)
  }, [onComplete])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Main loading content */}
      <div className="text-center">
        {/* Company Name */}
        <h1 className="text-5xl font-bold text-orange-500 mb-6 tracking-wide">
          ELIT TAXI
        </h1>
        
        {/* Loading Text */}
        <p className="text-gray-800 dark:text-white text-lg mb-6">
          {t("common.loading")}
        </p>
        
        {/* Loading Dots Animation */}
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  )
}
