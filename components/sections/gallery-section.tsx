"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

interface GallerySectionProps {
  language: "TR" | "EN"
}

export function GallerySection({ language }: GallerySectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const content = {
    TR: {
      title: "Learn & Lodge Galeri",
      subtitle: "Öğrencilerimizin İngiltere deneyimlerinden kareler",
      viewAll: "Tüm Galeriyi Gör",
    },
    EN: {
      title: "Learn & Lodge Gallery",
      subtitle: "Snapshots from our students' UK experiences",
      viewAll: "View Full Gallery",
    },
  }

  const t = content[language]

  const galleryImages = [
    {
      src: "/images/24.jpg",
      alt: "Students on educational tour in Cambridge",
      width: 960,
      height: 640,
    },
    {
      src: "/images/4.jpg",
      alt: "Group selfie at Greenwich Park with London skyline",
      width: 960,
      height: 640,
    },
    {
      src: "/images/51.jpg",
      alt: "Educational visit to Buckingham Palace with Erasmus+ banner",
      width: 960,
      height: 720,
    },
    {
      src: "/images/32.jpg",
      alt: "Student group at airport departure",
      width: 960,
      height: 640,
    },
    {
      src: "/images/50.jpg",
      alt: "Students exploring Oxford University",
      width: 640,
      height: 853,
    },
    {
      src: "/images/25.jpg",
      alt: "Iconic London red phone boxes experience",
      width: 960,
      height: 540,
    },
    {
      src: "/images/21.jpg",
      alt: "Students at Cambridge college entrance",
      width: 960,
      height: 540,
    },
    {
      src: "/images/15.jpg",
      alt: "Group tour in Oxford city center",
      width: 960,
      height: 640,
    },
    {
      src: "/images/52.jpg",
      alt: "Host family accommodation experience",
      width: 960,
      height: 540,
    },
    {
      src: "/images/47.jpg",
      alt: "Students at Brighton beach with ferris wheel",
      width: 960,
      height: 640,
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const getVisibleImages = () => {
    const visible = []
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + galleryImages.length) % galleryImages.length
      visible.push({ ...galleryImages[index], position: i })
    }
    return visible
  }

  return (
    <section id="galeri" className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">{t.title}</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Carousel Slider */}
        <div className="relative max-w-6xl mx-auto">
          <div className="relative h-[400px] md:h-[500px] overflow-hidden flex items-center justify-center">
            {getVisibleImages().map((image, idx) => {
              const isCenter = image.position === 0
              const isLeft = image.position === -1
              const isRight = image.position === 1

              return (
                <div
                  key={idx}
                  className={`absolute transition-all duration-500 ease-in-out ${
                    isCenter
                      ? "z-30 scale-100 opacity-100"
                      : isLeft
                        ? "z-10 -translate-x-[60%] scale-75 opacity-40 blur-sm"
                        : "z-10 translate-x-[60%] scale-75 opacity-40 blur-sm"
                  }`}
                  style={{
                    width: isCenter ? "500px" : "400px",
                    maxWidth: "90vw",
                  }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={image.src || "/placeholder.svg"}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 90vw, 500px"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-40 bg-primary/90 hover:bg-primary text-white p-3 rounded-full transition-all shadow-lg hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-40 bg-primary/90 hover:bg-primary text-white p-3 rounded-full transition-all shadow-lg hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 right-4 z-40">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 text-[#8B9A5B] hover:text-[#6B7A3B] transition-colors text-lg font-medium"
            >
              {t.viewAll} →
            </Link>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? "w-8 bg-primary" : "w-2 bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
