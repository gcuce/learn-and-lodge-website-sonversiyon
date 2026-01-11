"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false)
  const { language } = useLanguage()

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setShowConsent(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted")
    setShowConsent(false)
  }

  const rejectCookies = () => {
    localStorage.setItem("cookie-consent", "rejected")
    setShowConsent(false)
  }

  if (!showConsent) return null

  const content = {
    TR: {
      message:
        "Web sitemizde deneyiminizi geliştirmek için çerezler kullanıyoruz. Siteyi kullanmaya devam ederek çerez kullanımını kabul etmiş olursunuz.",
      accept: "Kabul Et",
      reject: "Reddet",
    },
    EN: {
      message:
        "We use cookies to improve your experience on our website. By continuing to use the site, you accept the use of cookies.",
      accept: "Accept",
      reject: "Decline",
    },
  }

  const t = content[language]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#566238]/95 backdrop-blur-md border-t border-white/10 p-4 md:p-6 shadow-2xl">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white text-sm md:text-base text-center sm:text-left flex-1">{t.message}</p>
        <div className="flex gap-3">
          <Button
            onClick={rejectCookies}
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white/10"
          >
            {t.reject}
          </Button>
          <Button onClick={acceptCookies} className="bg-[#AEBd71] hover:bg-[#9DAA60] text-white">
            {t.accept}
          </Button>
        </div>
      </div>
    </div>
  )
}
