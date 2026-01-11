"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, X, ArrowUp, ArrowDown } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function GalleryClient() {
  const { language } = useLanguage()
  const router = useRouter()
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [isAtTop, setIsAtTop] = useState(true)

  const content = {
    TR: {
      title: "Learn & Lodge Galeri",
      subtitle: "Öğrencilerimizin İngiltere deneyimlerinden kareler",
      backButton: "Galeri'ye Dön",
    },
    EN: {
      title: "Learn & Lodge Gallery",
      subtitle: "Snapshots from our students' UK experiences",
      backButton: "Back to Gallery",
    },
  }

  const t = content[language]

  // Gallery images with varied sizes for masonry layout
  const galleryImages = [
    { src: "/images/gallery/1.jpg", alt: "Gallery Image 1", width: 300, height: 200 },
    { src: "/images/gallery/2.jpg", alt: "Gallery Image 2", width: 400, height: 500 },
    { src: "/images/gallery/3.jpg", alt: "Gallery Image 3", width: 400, height: 300 },
    { src: "/images/gallery/4.jpg", alt: "Gallery Image 4", width: 500, height: 400 },
    { src: "/images/gallery/5.jpg", alt: "Gallery Image 5", width: 300, height: 300 },
    { src: "/images/gallery/6.jpg", alt: "Gallery Image 6", width: 300, height: 200 },
    { src: "/images/gallery/7.jpg", alt: "Gallery Image 7", width: 400, height: 300 },
    { src: "/images/gallery/8.jpg", alt: "Gallery Image 8", width: 300, height: 400 },
    { src: "/images/gallery/9.jpg", alt: "Gallery Image 9", width: 400, height: 300 },
    { src: "/images/gallery/10.jpg", alt: "Gallery Image 10", width: 300, height: 200 },
    { src: "/images/gallery/11.jpg", alt: "Gallery Image 11", width: 500, height: 350 },
    { src: "/images/gallery/12.jpg", alt: "Gallery Image 12", width: 300, height: 400 },
    { src: "/images/gallery/13.jpg", alt: "Gallery Image 13", width: 400, height: 300 },
    { src: "/images/gallery/14.jpg", alt: "Gallery Image 14", width: 300, height: 200 },
    { src: "/images/gallery/15.jpg", alt: "Gallery Image 15", width: 400, height: 500 },
    { src: "/images/gallery/16.jpg", alt: "Gallery Image 16", width: 300, height: 300 },
    { src: "/images/gallery/17.jpg", alt: "Gallery Image 17", width: 500, height: 350 },
    { src: "/images/gallery/18.jpg", alt: "Gallery Image 18", width: 300, height: 400 },
    { src: "/images/gallery/19.jpg", alt: "Gallery Image 19", width: 400, height: 300 },
    { src: "/images/gallery/20.jpg", alt: "Gallery Image 20", width: 300, height: 200 },
    { src: "/images/gallery/21.jpg", alt: "Gallery Image 21", width: 300, height: 400 },
    { src: "/images/gallery/22.jpg", alt: "Gallery Image 22", width: 500, height: 350 },
    { src: "/images/gallery/23.jpg", alt: "Gallery Image 23", width: 300, height: 300 },
    { src: "/images/gallery/24.jpg", alt: "Gallery Image 24", width: 400, height: 300 },
    { src: "/images/gallery/25.jpg", alt: "Gallery Image 25", width: 300, height: 200 },
    { src: "/images/gallery/26.jpg", alt: "Gallery Image 26", width: 400, height: 500 },
    { src: "/images/gallery/27.jpg", alt: "Gallery Image 27", width: 300, height: 300 },
    { src: "/images/gallery/28.jpg", alt: "Gallery Image 28", width: 500, height: 350 },
    { src: "/images/gallery/29.jpg", alt: "Gallery Image 29", width: 300, height: 400 },
    { src: "/images/gallery/30.jpg", alt: "Gallery Image 30", width: 400, height: 300 },
    { src: "/images/gallery/31.jpg", alt: "Gallery Image 31", width: 300, height: 200 },
    { src: "/images/gallery/32.jpg", alt: "Gallery Image 32", width: 300, height: 400 },
    { src: "/images/gallery/33.jpg", alt: "Gallery Image 33", width: 500, height: 350 },
    { src: "/images/gallery/34.jpg", alt: "Gallery Image 34", width: 300, height: 300 },
    { src: "/images/gallery/35.jpg", alt: "Gallery Image 35", width: 400, height: 300 },
    { src: "/images/gallery/36.jpg", alt: "Gallery Image 36", width: 300, height: 200 },
    { src: "/images/gallery/37.jpg", alt: "Gallery Image 37", width: 400, height: 500 },
    { src: "/images/gallery/38.jpg", alt: "Gallery Image 38", width: 300, height: 300 },
    { src: "/images/gallery/39.jpg", alt: "Gallery Image 39", width: 500, height: 350 },
    { src: "/images/gallery/40.jpg", alt: "Gallery Image 40", width: 300, height: 400 },
    { src: "/images/gallery/41.jpg", alt: "Gallery Image 41", width: 400, height: 300 },
    { src: "/images/gallery/42.jpg", alt: "Gallery Image 42", width: 300, height: 200 },
    { src: "/images/gallery/43.jpg", alt: "Gallery Image 43", width: 300, height: 400 },
    { src: "/images/gallery/44.jpg", alt: "Gallery Image 44", width: 400, height: 300 },
    { src: "/images/gallery/45.jpg", alt: "Gallery Image 45", width: 500, height: 350 },
    { src: "/images/gallery/46.jpg", alt: "Gallery Image 46", width: 300, height: 300 },
    { src: "/images/gallery/47.jpg", alt: "Gallery Image 47", width: 400, height: 300 },
    { src: "/images/gallery/48.jpg", alt: "Gallery Image 48", width: 300, height: 200 },
    { src: "/images/gallery/49.jpg", alt: "Gallery Image 49", width: 300, height: 400 },
    { src: "/images/gallery/50.jpg", alt: "Gallery Image 50", width: 400, height: 300 },
    { src: "/images/gallery/51.jpg", alt: "Gallery Image 51", width: 500, height: 350 },
    { src: "/images/gallery/52.jpg", alt: "Gallery Image 52", width: 300, height: 300 },
  ]

  const scrollToGallerySection = () => {
    router.push("/")
    setTimeout(() => {
      const section = document.getElementById("galeri")
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 100)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.body.scrollHeight

      setIsAtTop(scrollPosition < 200)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  useEffect(() => {
    if (selectedImage !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [selectedImage])

  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" className="gap-2" onClick={scrollToGallerySection}>
            <ArrowLeft className="h-4 w-4" />
            {t.backButton}
          </Button>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="w-full px-4 md:px-8 lg:px-12 py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">{t.title}</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Masonry layout with CSS columns */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 max-w-[1800px] mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg bg-muted mb-3 md:mb-4 break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-300"
              onClick={() => setSelectedImage(index)}
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Popup */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-white/80 transition-colors z-[101]"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <Image
                src={galleryImages[selectedImage].src || "/placeholder.svg"}
                alt={galleryImages[selectedImage].alt}
                fill
                className="object-contain"
                sizes="100vw"
                quality={100}
              />
            </div>
          </div>

          {/* Navigation arrows */}
          {selectedImage > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(selectedImage - 1)
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80 transition-colors"
              aria-label="Previous image"
            >
              <ArrowLeft className="w-12 h-12" />
            </button>
          )}

          {selectedImage < galleryImages.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(selectedImage + 1)
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80 transition-colors"
              aria-label="Next image"
            >
              <ArrowLeft className="w-12 h-12 rotate-180" />
            </button>
          )}

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      <button
        onClick={isAtTop ? scrollToBottom : scrollToTop}
        className="fixed bottom-8 right-8 z-50 bg-[#8B9A5B] hover:bg-[#7a8850] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        aria-label={isAtTop ? "Scroll to bottom" : "Scroll to top"}
      >
        {isAtTop ? <ArrowDown className="w-6 h-6" /> : <ArrowUp className="w-6 h-6" />}
      </button>
    </div>
  )
}
