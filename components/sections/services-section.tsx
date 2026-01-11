"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MapPin, UserCheck, ClipboardCheck } from "lucide-react"

interface ServicesSectionProps {
  language: "TR" | "EN"
}

export function ServicesSection({ language }: ServicesSectionProps) {
  const content = {
    TR: {
      title: "Learn & Lodge danışanlarına neler sunar?",
      services: [
        {
          icon: MapPin,
          title: "Londra'da Yerinde Destek",
          description:
            "Birleşik Krallık’a adım attığınız andan itibaren, Londra merkezli ofisimiz sürecinizin her aşamasını yakından takip eder ve ihtiyaç duyduğunuz her anda hızlı ve güvenilir çözümler sunar.",
          image: "/london-office-support-education-consulting.jpg",
        },
        {
          icon: UserCheck,
          title: "Gerçek Anlamda Kişiselleştirilmiş Rehberlik",
          description:
            "Hedeflerinizi, bütçenizi ve zaman planınızı detaylı şekilde değerlendirerek; size en uygun okul, program ve başvuru sürecini net ve yapılandırılmış bir yol haritasına dönüştürüyoruz.",
          image: "/personalized-education-guidance-consulting.jpg",
        },
        {
          icon: ClipboardCheck,
          title: "Hepsi Bir Arada Süreç Yönetimi",
          description:
            "Okul başvurularından vize işlemlerine, konaklamadan yerleşim sürecine kadar tüm adımları tek merkezden koordine ediyor; sorunsuz, düzenli ve stressiz bir başvuru deneyimi sağlıyoruz.",
          image: "/complete-education-process-management-visa.jpg",
        },
      ],
    },
    EN: {
      title: "What does Learn & Lodge provide for its clients?",
      services: [
        {
          icon: MapPin,
          title: "On-Site Support in London",
          description:
            "From the moment you arrive in the UK, our London-based office closely monitors every stage of your journey, providing fast, reliable solutions whenever you need them.",
          image: "/london-office-support-education-consulting.jpg",
        },
        {
          icon: UserCheck,
          title: "Truly Personalized Guidance",
          description:
            "By carefully considering your goals, budget, and timeline, we transform the most suitable school, program, and application process into a clear and structured roadmap designed specifically for you.",
          image: "/personalized-education-guidance-consulting.jpg",
        },
        {
          icon: ClipboardCheck,
          title: "All-in-One Process Management",
          description:
            "From school applications and visa procedures to accommodation and settlement, we coordinate every step—ensuring a smooth, organized, and stress-free application journey.",
          image: "/complete-education-process-management-visa.jpg",
        },
      ],
    },
  }

  const { title, services } = content[language]

  return (
    <section className="py-16 md:py-24 bg-background relative">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-center text-foreground mb-12 md:mb-16 text-balance">
          {title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group overflow-hidden border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-2 bg-card"
              >
                <CardContent className="p-0">
                  {/* Image section */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-primary text-primary-foreground">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content section */}
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
