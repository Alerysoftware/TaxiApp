"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const languages = [
    { code: "tr", label: "TR", name: "Türkçe" },
    { code: "en", label: "EN", name: "English" },
    { code: "ru", label: "RU", name: "Русский" },
    { code: "el", label: "EL", name: "Ελληνικά" },
  ]

  return (
    <div className="flex items-center gap-2 group">
      <Globe className="h-4 w-4 text-gray-500 group-hover:text-yellow-400 transition-colors duration-300" />
      <div className="flex rounded-md border border-gray-200 dark:border-gray-700 overflow-hidden group-hover:scale-105 transition-all duration-300 min-w-fit">
        {languages.map((lang) => (
          <div key={lang.code} className="relative group/button">
            <Button
              variant={language === lang.code ? "default" : "ghost"}
              size="sm"
              onClick={() => setLanguage(lang.code as any)}
              className={`rounded-none px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-110 relative z-10 min-w-[2.5rem] ${
                language === lang.code
                  ? "bg-yellow-500 text-black hover:bg-yellow-600 hover:scale-110"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 hover:scale-110"
              }`}
            >
              {lang.label}
            </Button>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-xl opacity-0 group-hover/button:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 border border-gray-700">
              {lang.name}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-transparent border-t-gray-900"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}