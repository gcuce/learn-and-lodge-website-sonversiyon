"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react"

interface ContactSectionProps {
  language: "TR" | "EN"
}

export function ContactSection({ language }: ContactSectionProps) {
  const content = {
    TR: {
      title: "İletişim",
      subtitle: "Size nasıl yardımcı olabiliriz?",
      londonOffice: "Londra Ofisi",
      turkeyOffice: "Türkiye Ofisi",
      viewMap: "Haritada Görüntüle",
      socialMedia: "Sosyal Medya",
      followUs: "Bizi takip edin",
      whatsappCta: "Hemen İletişime Geçin",
      whatsappDesc: "Sorularınız için WhatsApp üzerinden bize ulaşabilirsiniz.",
    },
    EN: {
      title: "Contact",
      subtitle: "How can we help you?",
      londonOffice: "London Office",
      turkeyOffice: "Turkey Office",
      viewMap: "View on Map",
      socialMedia: "Social Media",
      followUs: "Follow us",
      whatsappCta: "Get in Touch Now",
      whatsappDesc: "You can reach us via WhatsApp for your questions.",
    },
  }

  const t = content[language]

  return (
   <section
  id="iletisim"
  className="bg-gradient-to-br from-primary/5 via-background to-background py-16 md:py-20"
>
  <div className="relative pb-16 bg-gradient-to-br from-primary/30 via-primary/10 to-background">
    <div className="w-full flex justify-center">
      <div className="max-w-3xl text-center px-4 mt-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h2>
        <p className="text-lg md:text-xl text-muted-foreground">{t.subtitle}</p>
      </div>
    </div>
  </div>



      {/* Offices Section - Enhanced card styling with more color */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto md:items-stretch">
          {/* London Office */}
          <Card className="overflow-hidden hover:shadow-2xl transition-all hover:scale-[1.02] flex flex-col border-primary/20 bg-gradient-to-br from-background to-primary/5">
            <div className="p-6 bg-gradient-to-r from-primary/20 to-primary/10 border-b border-primary/20">
              <h4 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <span className="text-3xl">🇬🇧</span>
                {t.londonOffice}
              </h4>
              <p className="text-sm text-muted-foreground font-medium">Learn & Lodge – United Kingdom</p>
            </div>

            <div className="p-6 space-y-4 flex-grow bg-background/50">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <p className="text-sm font-medium">29 Dartmouth PL, London SE23 3AU, United Kingdom</p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+447830710170" className="text-sm font-medium hover:text-primary transition-colors">
                  +44 7830 710170
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:melek.yilmaz@learnlodge.com"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  melek.yilmaz@learnlodge.com
                </a>
              </div>

              <a
                href="https://maps.google.com/?q=29+Dartmouth+PL,+London+SE23+3AU,+United+Kingdom"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full mt-4 gap-2 shadow-lg">
                  <ExternalLink className="h-4 w-4" />
                  {t.viewMap}
                </Button>
              </a>
            </div>

            {/* Map Embed */}
            <div className="w-full h-64 border-t">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2488.044545678912!2d-0.0573828!3d51.444336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876028b7c3d3f6d%3A0x1234567890abcdef!2s29%20Dartmouth%20Pl%2C%20London%20SE23%203AU%2C%20UK!5e0!3m2!1sen!2suk!4v1640000000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Card>

          {/* Turkey Office */}
          <Card className="overflow-hidden hover:shadow-2xl transition-all hover:scale-[1.02] flex flex-col border-primary/20 bg-gradient-to-br from-background to-primary/5">
            <div className="p-6 bg-gradient-to-r from-primary/20 to-primary/10 border-b border-primary/20">
              <h4 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <span className="text-3xl">🇹🇷</span>
                {t.turkeyOffice}
              </h4>
              <p className="text-sm text-muted-foreground font-medium">Learn & Lodge – Türkiye</p>
            </div>

            <div className="p-6 space-y-4 flex-grow bg-background/50">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <p className="text-sm font-medium">
                  Babacan Premium 4/B, B Blok – İstanbul
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+905458503997" className="text-sm font-medium hover:text-primary transition-colors">
                  0545 850 39 97
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:gulbeyza.cuce@learnlodge.com"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  gulbeyza.cuce@learnlodge.com
                </a>
              </div>

              <a
                href="https://maps.google.com/?q=Zafer+Mahallesi,+Adile+Naşit+Bulvarı+185.+Sokak+No:395,+Babacan+Premium+4/B,+B+Blok,+34513+Esenyurt/İstanbul"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full mt-4 gap-2 shadow-lg">
                  <ExternalLink className="h-4 w-4" />
                  {t.viewMap}
                </Button>
              </a>
            </div>

            {/* Map Embed */}
            <div className="w-full h-64 border-t">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.234567890123!2d28.6754321!3d41.0351234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b55f0a1d3e8e8f%3A0x123456789abcdef0!2sZafer%2C%20Adile%20Na%C5%9Fit%20Blv.%20185.%20Sk.%20No%3A395%2C%2034513%20Esenyurt%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1640000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Social Media Section - Added more vibrant background */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">{t.socialMedia}</h3>
            <p className="text-muted-foreground mb-8 text-lg">{t.followUs}</p>

            <div className="flex justify-center gap-6">
              <a
                href="https://www.linkedin.com/company/learnandlodge"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all shadow-lg group-hover:scale-110 border-2 border-primary/20">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
              </a>

              <a
                href="https://www.instagram.com/learnandlodge"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all shadow-lg group-hover:scale-110 border-2 border-primary/20">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.689-.07-4.849 0-3.204.012-3.584.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.28-.059-1.689-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </a>

              <a
                href="https://www.facebook.com/LearnandLodge"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all shadow-lg group-hover:scale-110 border-2 border-primary/20">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp CTA - Using site primary color instead of green */}
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-3xl mx-auto p-8 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5 border-primary/30 shadow-xl">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">{t.whatsappCta}</h3>
            <p className="text-muted-foreground mb-6 text-lg">{t.whatsappDesc}</p>
            <a href="https://wa.me/905458503997" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2 shadow-lg">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp
              </Button>
            </a>
          </div>
        </Card>
      </div>
    </section>
  )
}
