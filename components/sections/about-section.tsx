"use client"

import Image from "next/image"

interface AboutSectionProps {
  language: "TR" | "EN"
}

export function AboutSection({ language }: AboutSectionProps) {
  const content = {
  TR: {
    title: "Hakkımızda",
    paragraphs: [
      "Learn & Lodge, 2015 yılında Mahmut Aydın tarafından MTC London bünyesinde kurulmuş, Birleşik Krallık odaklı bir eğitim ve vize danışmanlığıdır.",
      "Danışmanlık modelimiz; kurucumuzun İngiltere eğitim sektöründeki uzun yıllara dayanan deneyimi, aktif kurumsal iş birlikleri ve uluslararası öğrenci süreçlerindeki derin uzmanlığı üzerine kuruludur.",
      "Kesintisiz ve kapsamlı destek sunabilmek adına hem Türkiye’de hem de Birleşik Krallık’ta aktif ofislerimiz bulunmaktadır.",
      "Londra ofisimiz, Melek Yılmaz koordinasyonunda, öğrencilerin yerleşim ve adaptasyon süreçlerini yakından takip eder.",
      "Türkiye ofisimiz ise Gülbeyza Cüce liderliğinde birebir danışmanlık sunar ve tüm başvuru öncesi hazırlıkları planlı ve sistemli bir şekilde yürütür.",
      "Eğitim hedeflerinin belirlenmesinden kurum seçimine, vize başvurularından konaklama ve yerleşim düzenlemelerine kadar tüm süreci tek merkezden yönetiyor; danışanlarımızın İngiltere’ye geçişini güvenli, doğru ve stressiz bir şekilde gerçekleştiriyoruz.",
    ],
  },
  EN: {
    title: "About Us",
    paragraphs: [
      "Learn & Lodge is a UK-based and focused education and visa consultancy established in 2015 by Mahmut Aydın under the umbrella of MTC London.",
      "Our consultancy model is built on our founder’s extensive experience in the UK education sector, active institutional involvement, and deep expertise in international student processes.",
      "To ensure uninterrupted and comprehensive support, we operate active offices in both Turkey and the United Kingdom.",
      "Our London office, coordinated by Melek Yılmaz, closely oversees students’ settlement and adaptation processes.",
      "Our Turkey office, led by Gülbeyza Cüce, conducts one-on-one consultations and manages all pre-application preparations in a structured and organized manner.",
      "From identifying educational goals and selecting institutions to visa applications, accommodation, and settlement arrangements, we manage the entire journey from a single center—guiding our clients’ transition to the UK with a secure, accurate, and stress-free approach.",
    ],
  },
}


  const t = content[language]

  return (
    <section id="hakkimizda" className="relative py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary text-balance">{t.title}</h2>
            <div className="space-y-4 text-foreground/90 leading-relaxed">
              {t.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center py-8 lg:py-12">
            <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64">
              <Image
                src="/images/ll-20logo.png"
                alt="Learn & Lodge"
                fill
                className="object-contain"
                style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.3))" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
