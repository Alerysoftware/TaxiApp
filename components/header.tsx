"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Phone, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { useLanguage } from "@/contexts/language-context"
import LanguageSwitcher from "./language-switcher"
import { ThemeToggle } from "./theme-toggle"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b bg-white dark:bg-gray-900 backdrop-blur supports-[backdrop-filter]:bg-white/95 dark:supports-[backdrop-filter]:bg-gray-900/95 border-gray-200 dark:border-gray-700/50 shadow-lg">
      <div className="container mx-auto px-2 sm:px-4 md:px-6 flex h-14 sm:h-16 items-center justify-between min-w-0">
        {/* Logo Section */}
        <div className="flex items-center gap-2 sm:gap-3 group flex-shrink-0">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group-hover:scale-105 transition-all duration-300">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/30">
              <Star className="h-4 w-4 sm:h-5 sm:w-5 text-black" />
            </div>
            <div className="min-w-0">
              <span className="text-lg sm:text-xl font-bold tracking-wider text-yellow-500 group-hover:text-yellow-400 transition-colors duration-300 whitespace-nowrap">
                ELITE TAXI
              </span>
              <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300 whitespace-nowrap">
                Premium Service
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex gap-4 xl:gap-6 2xl:gap-8 flex-shrink-0">
            <Link
              href="/"
              className="group relative text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              {t("header.home")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/services"
              className="group relative text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              {t("header.services")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/contact"
              className="group relative text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              {t("header.contact")}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 flex-shrink-0 min-w-0">
          {/* Language Switcher - Hidden on very small screens */}
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          
          {/* Theme Toggle */}
          <ThemeToggle />
          
          {/* Phone Number - Responsive */}
          <div className="hidden md:flex group items-center gap-2 lg:gap-3 bg-gray-100/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-lg lg:rounded-xl px-2 lg:px-4 py-1.5 lg:py-2 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20 border border-gray-200/50 dark:border-gray-700/50 hover:border-yellow-500/30">
            <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/50 flex-shrink-0">
              <Phone className="h-3 w-3 lg:h-4 lg:w-4 text-white drop-shadow-lg" />
            </div>
            <span className="font-medium text-gray-700 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300 text-xs lg:text-sm whitespace-nowrap">
              {t("common.phone")}
            </span>
          </div>
          
          {/* Book Now Button - Responsive */}
          <a
            href="https://wa.me/905338806808"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white font-bold py-1.5 px-2 sm:py-2 sm:px-3 lg:py-3 lg:px-6 rounded-lg lg:rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/30 inline-flex items-center gap-1 lg:gap-2 text-xs sm:text-sm lg:text-base whitespace-nowrap"
          >
            <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-white group-hover:rotate-12 transition-transform duration-300" />
            <span className="hidden sm:inline">{t("header.bookNow")}</span>
            <span className="sm:hidden">Ara</span>
          </a>
        </div>

        {/* Mobile Menu Trigger - Responsive */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="outline" size="icon" className="group hover:scale-105 transition-all duration-300 hover:bg-gray-800 hover:border-yellow-500/50">
              <Menu className="h-5 w-5 md:h-6 md:w-6 group-hover:rotate-12 transition-transform duration-300" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="grid gap-6 py-6">
              <div className="flex justify-center gap-4">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>

              <Link
                href="/"
                className="group text-lg font-medium text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <span className="w-2 h-2 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                {t("header.home")}
              </Link>

              <Link
                href="/services"
                className="group text-lg font-medium text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <span className="w-2 h-2 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                {t("header.services")}
              </Link>

              <Link
                href="/contact"
                className="group text-lg font-medium text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <span className="w-2 h-2 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                {t("header.contact")}
              </Link>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="group flex items-center gap-3 bg-gray-100/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl px-4 py-3 mb-4 hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition-all duration-300 hover:scale-105">
                  <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/50">
                    <Phone className="h-4 w-4 text-white drop-shadow-lg" />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-300 transition-colors duration-300">
                    {t("common.phone")}
                  </span>
                </div>
                <a
                  href="https://wa.me/905338806808"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/30 inline-flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4 text-white group-hover:rotate-12 transition-transform duration-300" />
                  {t("header.bookNow")}
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
