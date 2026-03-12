"use client"

import  Header  from "@/components/header"
import  HeroSection  from "@/components/hero-section"
import  ServicesSection  from "@/components/services-section"
import  AboutSection  from "@/components/about-section"
import  EducationSection  from "@/components/education-section"
import  GallerySection  from "@/components/gallery-section"
import  BlogSection  from "@/components/blog-section"
import  ContactSection  from "@/components/contact-section"
import  Footer  from "@/components/footer"
import MtcBanner from "@/components/mtcBanner";
import { useLanguage } from "@/lib/language-context"

export default function HomePage() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection language={language} />
        <ServicesSection language={language} />
        <AboutSection language={language} />
        <MtcBanner />
        <EducationSection language={language} />
        <GallerySection language={language} />
        <BlogSection language={language} limit={6} />
        <ContactSection language={language} />
      </main>
      <Footer />
    </div>
  )
}
