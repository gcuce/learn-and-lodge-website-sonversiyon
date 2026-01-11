"use client"

import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  language: "TR" | "EN"
}

export function HeroSection({ language }: HeroSectionProps) {
  const content = {
    TR: {
      badge: "LEARN & LODGE",
      title: "Eğitim Danışmanlığı",
      description:
        "Dil okulları, lisans ve yüksek lisans programları, sertifika programları için eğitim danışmanlığı.",
      cta: "WhatsApp ile İletişime Geçin",
    },
    EN: {
      badge: "LEARN & LODGE",
      title: "Educational Consultancy",
      description:
        "Education consultancy for language schools, undergraduate and postgraduate programmes, and certificate programmes.",
      cta: "Contact via WhatsApp",
    },
  }

  const t = content[language]

  const whatsappNumber = "905458503997"
  const whatsappMessage = encodeURIComponent(
    language === "TR"
      ? "Merhaba, yurtdışı eğitim danışmanlığı hakkında bilgi almak istiyorum."
      : "Hello, I would like to get information about international education consultancy.",
  )

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
  <video
    autoPlay
    loop
    muted
    playsInline
    preload="metadata"
    className="w-full h-full object-cover"
  >
    <source src="/bgvideo/herovideo.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-gradient-to-br from-[#F4F2E7]/70 via-[#566238]/55 to-[#AEBd71]/45" />
</div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-32 sm:pt-36 md:pt-40 lg:pt-44 pb-8">
        <div className="max-w-4xl mx-auto text-center space-y-3 sm:space-y-4 md:space-y-6">
          <p
            className="text-accent font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl tracking-wide uppercase"
            style={{
              fontFamily: "Poppins, sans-serif",
              textShadow: "3px 3px 10px rgba(0,0,0,0.8)",
            }}
          >
            {t.badge}
          </p>

          <h1
            className="text-white font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-tight px-2"
            style={{
              fontFamily: "Poppins, sans-serif",
              textShadow: "4px 4px 12px rgba(0,0,0,0.85)",
            }}
          >
            {t.title}
          </h1>

          <p
            className="text-white/95 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto px-4"
            style={{
              fontFamily: "Lato, sans-serif",
              textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
            }}
          >
            {t.description}
          </p>

          <div className="flex flex-col items-center pt-2 md:pt-4">
            <Button
              asChild
              size="lg"
              className="bg-[#AEBd71] hover:bg-[#9DAA60] text-white font-semibold px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 lg:py-6 text-xs sm:text-sm md:text-base lg:text-lg shadow-2xl hover:shadow-[#AEBd71]/50 transition-all duration-300 group rounded-full"
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 md:gap-3"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span className="text-xs sm:text-sm md:text-base lg:text-lg">{t.cta}</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background via-background/50 to-transparent z-10" />
    </section>
  )
}
