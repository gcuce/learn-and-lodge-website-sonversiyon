"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function Header() {
  const { language, setLanguage } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200)
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const content = {
    TR: {
      nav: {
        home: "Anasayfa",
        about: "Hakkımızda",
        education: "İngiltere'de Eğitim",
        gallery: "Galeri", // Added gallery nav item
        blog: "Blog",
        contact: "İletişim",
      },
    },
    EN: {
      nav: {
        home: "Home",
        about: "About Us",
        education: "Education in UK",
        gallery: "Gallery", // Added gallery nav item
        blog: "Blog",
        contact: "Contact",
      },
    },
  }

  const t = content[language]

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <div
        className={`absolute top-0 left-0 right-0 z-50 w-full bg-transparent transition-all duration-300 ${isScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
      >
        <div className="container mx-auto px-4 lg:px-8 pt-8 md:pt-12 lg:pt-16 pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2 md:gap-3 pt-4 md:pt-6 lg:pt-8">
              <a
                href="https://www.linkedin.com/company/learnandlodge"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-colors"
                style={{ filter: "drop-shadow(2px 2px 6px rgba(0,0,0,0.8))" }}
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/learnandlodge"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-colors"
                style={{ filter: "drop-shadow(2px 2px 6px rgba(0,0,0,0.8))" }}
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.584.072-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.28-.059-1.689-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/LearnandLodge"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent transition-colors"
                style={{ filter: "drop-shadow(2px 2px 6px rgba(0,0,0,0.8))" }}
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>

            <a
              href="/"
              onClick={scrollToTop}
              className="pointer-events-none flex-shrink-0 absolute left-1/2 -translate-x-1/2 top-2 md:top-4 lg:top-6 cursor-pointer"
            >
              <Image
                src="/images/ll-20logo.png"
                alt="Learn & Lodge"
                width={120}
                height={120}
                className="h-16 w-auto sm:h-20 md:h-24 lg:h-28 xl:h-32"
                priority
                style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.9))" }}
              />
            </a>

 <div
  onClick={() => window.location.href = "tel:+905458503997"}
  className="flex items-center gap-1 md:gap-2 text-white font-semibold text-xs sm:text-sm md:text-base pt-4 md:pt-6 lg:pt-8 cursor-pointer hover:text-accent transition-colors"
  style={{ filter: "drop-shadow(2px 2px 6px rgba(0,0,0,0.8))" }}
>
  <svg
    className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>

  <span>
    <span className="hidden sm:inline">0545 850 39 97</span>
    <span className="sm:hidden">Tel</span>
  </span>
</div>


          </div>
        </div>
      </div>

      <nav
        className={`absolute left-0 right-0 z-40 w-full bg-[#566238]/95 backdrop-blur-md border-t border-white/10 transition-all duration-300 ${isScrolled
            ? "opacity-0 pointer-events-none"
            : "top-24 sm:top-28 md:top-32 lg:top-36 xl:top-40 opacity-100"
          }`}
      >

        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between relative h-12 md:h-14">
            <div className="hidden lg:flex items-center justify-center flex-1 gap-1">
              <a
                href="/"
                onClick={scrollToTop}
                className="text-white hover:text-accent transition-colors font-semibold text-sm px-4 xl:px-6 py-3 relative group cursor-pointer"
              >
                {t.nav.home}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent"></span>
              </a>
              <a
                href="#hakkimizda"
                onClick={(e) => scrollToSection(e, "hakkimizda")}
                className="text-white hover:text-accent transition-colors font-semibold text-sm px-4 xl:px-6 py-3 relative group"
              >
                {t.nav.about}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
              <a
                href="#education"
                onClick={(e) => scrollToSection(e, "education")}
                className="text-white hover:text-accent transition-colors font-semibold text-sm px-4 xl:px-6 py-3 relative group"
              >
                {t.nav.education}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
              <a
                href="#galeri"
                onClick={(e) => scrollToSection(e, "galeri")}
                className="text-white hover:text-accent transition-colors font-semibold text-sm px-4 xl:px-6 py-3 relative group"
              >
                {t.nav.gallery}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
              <a
                href="#blog"
                onClick={(e) => scrollToSection(e, "blog")}
                className="text-white hover:text-accent transition-colors font-semibold text-sm px-4 xl:px-6 py-3 relative group"
              >
                {t.nav.blog}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
              <a
                href="#iletisim"
                onClick={(e) => scrollToSection(e, "iletisim")}
                className="text-white hover:text-accent transition-colors font-semibold text-sm px-4 xl:px-6 py-3 relative group"
              >
                {t.nav.contact}
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </a>
            </div>

            <div className="absolute right-14 lg:right-4 flex items-center gap-2 md:gap-3 px-3 py-1.5 bg-white/5 rounded-full backdrop-blur-sm">
              <button
                onClick={() => setLanguage("TR")}
                className={`font-bold text-xs md:text-sm transition-colors ${language === "TR" ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                TR
              </button>
              <span className="text-white/30">|</span>
              <button
                onClick={() => setLanguage("EN")}
                className={`font-bold text-xs md:text-sm transition-colors ${language === "EN" ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden absolute left-4 p-2 hover:bg-white/10 rounded transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5 md:w-6 md:h-6 text-white"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden bg-[#566238]/98 backdrop-blur-md border-t border-white/10 py-4">
              <div className="flex flex-col space-y-2">
                <a
                  href="/"
                  onClick={scrollToTop}
                  className="text-white hover:text-accent hover:bg-white/10 transition-colors font-semibold text-sm px-4 py-3 cursor-pointer"
                >
                  {t.nav.home}
                </a>
                <a
                  href="#hakkimizda"
                  onClick={(e) => scrollToSection(e, "hakkimizda")}
                  className="text-white hover:text-accent hover:bg-white/10 transition-colors font-semibold text-sm px-4 py-3"
                >
                  {t.nav.about}
                </a>
                <a
                  href="#education"
                  onClick={(e) => scrollToSection(e, "education")}
                  className="text-white hover:text-accent hover:bg-white/10 transition-colors font-semibold text-sm px-4 py-3"
                >
                  {t.nav.education}
                </a>
                <a
                  href="#galeri"
                  onClick={(e) => scrollToSection(e, "galeri")}
                  className="text-white hover:text-accent hover:bg-white/10 transition-colors font-semibold text-sm px-4 py-3"
                >
                  {t.nav.gallery}
                </a>
                <a
                  href="#blog"
                  onClick={(e) => scrollToSection(e, "blog")}
                  className="text-white hover:text-accent hover:bg-white/10 transition-colors font-semibold text-sm px-4 py-3"
                >
                  {t.nav.blog}
                </a>
                <a
                  href="#iletisim"
                  onClick={(e) => scrollToSection(e, "iletisim")}
                  className="text-white hover:text-accent hover:bg-white/10 transition-colors font-semibold text-sm px-4 py-3"
                >
                  {t.nav.contact}
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 p-3 bg-[#8B9A5B] hover:bg-[#566238] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Sayfa Başına Dön"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
        </button>
      )}
    </>
  )
}
