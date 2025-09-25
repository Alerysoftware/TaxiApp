"use client"

import Link from "next/link"
import { Phone, MapPin, Facebook } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"

export default function Footer() {
  const router = useRouter()
  const { t } = useLanguage()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const navigateToServices = () => {
    router.push("/services")
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  const navigateToContact = () => {
    router.push("/contact")
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  const navigateToHome = () => {
    router.push("/")
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-32 h-32 bg-yellow-500/5 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -top-4 -right-4 w-32 h-32 bg-orange-500/5 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-yellow-500/5 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group">
            <h3 className="text-lg font-bold text-yellow-500 mb-3 group-hover:scale-105 group-hover:text-yellow-400 transition-all duration-300">
              ELITE TAXI
            </h3>
            <p className="mb-6 text-sm text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
              {t("footer.description")}
            </p>
            <div className="space-y-4">
              <p className="text-sm text-white font-medium">{t("footer.followUs")}</p>
              <div className="flex space-x-4">
                <Link
                  href="https://www.facebook.com/profile.php?id=61575834839473"
                  className="group/social bg-gray-800 hover:bg-gray-700 p-2 rounded-lg transition-all duration-300 hover:scale-110 hover:rotate-12"
                >
                  <Facebook className="h-5 w-5 text-white group-hover/social:animate-bounce" />
                  <span className="sr-only">Facebook</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="group">
            <h3 className="text-lg font-semibold mb-3 text-white group-hover:scale-105 group-hover:text-yellow-400 transition-all duration-300">
              {t("footer.quickLinks")}
            </h3>
            <nav className="flex flex-col space-y-2">
              <button
                onClick={navigateToHome}
                className="group/link hover:text-yellow-500 transition-all duration-300 text-left text-sm text-gray-300 hover:scale-105 hover:translate-x-2"
              >
                <span className="group-hover/link:font-medium transition-all duration-300">
                  {t("footer.home")}
                </span>
              </button>
              <button
                onClick={navigateToServices}
                className="group/link hover:text-yellow-500 transition-all duration-300 text-left text-sm text-gray-300 hover:scale-105 hover:translate-x-2"
              >
                <span className="group-hover/link:font-medium transition-all duration-300">
                  {t("footer.services")}
                </span>
              </button>
              <button
                onClick={navigateToContact}
                className="group/link hover:text-yellow-500 transition-all duration-300 text-left text-sm text-gray-300 hover:scale-105 hover:translate-x-2"
              >
                <span className="group-hover/link:font-medium transition-all duration-300">
                  {t("footer.contact")}
                </span>
              </button>
            </nav>
          </div>

          <div id="contact" className="group">
            <h3 className="text-lg font-semibold mb-3 text-white group-hover:scale-105 group-hover:text-yellow-400 transition-all duration-300">
              {t("footer.contactUs")}
            </h3>
            <div className="space-y-2">
              <div className="group/contact flex items-start gap-2 hover:scale-105 transition-all duration-300">
                <Phone className="h-4 w-4 text-yellow-500 mt-0.5 group-hover/contact:rotate-12 group-hover/contact:scale-110 transition-all duration-300" />
                <span className="text-sm text-gray-300 group-hover/contact:text-white group-hover/contact:font-medium transition-all duration-300">
                  {t("common.phone")}
                </span>
              </div>

              <div className="group/contact flex items-start gap-2 hover:scale-105 transition-all duration-300">
                <MapPin className="h-4 w-4 text-yellow-500 mt-0.5 group-hover/contact:rotate-12 group-hover/contact:scale-110 transition-all duration-300" />
                <span className="text-sm text-gray-300 group-hover/contact:text-white group-hover/contact:font-medium transition-all duration-300">
                  {t("common.location")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-4 text-center text-xs text-gray-400 group">
          <p className="group-hover:scale-105 group-hover:text-gray-300 transition-all duration-300">
            &copy; {new Date().getFullYear()} {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}
