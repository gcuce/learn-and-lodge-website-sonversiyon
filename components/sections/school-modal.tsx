"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ExternalLink, MapPin, Users, Clock, Home, Target, Award } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SchoolInfo {
  name: string
  nameEn?: string
  website: string
  address: string
  addressEn?: string
  transport: string
  transportEn?: string
  courses: string[]
  coursesEn?: string[]
  classSize: string
  classSizeEn?: string
  duration: string
  durationEn?: string
  accommodation: string
  accommodationEn?: string
  suitableFor: string
  suitableForEn?: string
  logo: string
  accreditation?: string
  accreditationEn?: string
  locations?: string[]
  locationsEn?: string[]
}

interface SchoolModalProps {
  school: SchoolInfo | null
  isOpen: boolean
  onClose: () => void
  language: "TR" | "EN"
}

export function SchoolModal({ school, isOpen, onClose, language }: SchoolModalProps) {
  if (!school) return null

  const content = {
    address: language === "EN" ? "Address:" : "Adres:",
    transport: language === "EN" ? "Transport:" : "Ulaşım:",
    branches: language === "EN" ? "Branches:" : "Şubeler:",
    accreditation: language === "EN" ? "Accreditation:" : "Akreditasyon:",
    courses: language === "EN" ? "Courses:" : "Kurslar:",
    classSize: language === "EN" ? "Class Size" : "Sınıf Mevcudu",
    duration: language === "EN" ? "Lesson Duration" : "Ders Süreleri",
    accommodation: language === "EN" ? "Accommodation" : "Konaklama",
    suitableFor: language === "EN" ? "Suitable For:" : "Kimler İçin Uygun:",
    contactButton: language === "EN" ? "Contact for Detailed Information" : "Detaylı Bilgi İçin İletişime Geçin",
  }

  const schoolData = {
    name: language === "EN" && school.nameEn ? school.nameEn : school.name,
    address: language === "EN" && school.addressEn ? school.addressEn : school.address,
    transport: language === "EN" && school.transportEn ? school.transportEn : school.transport,
    courses: language === "EN" && school.coursesEn ? school.coursesEn : school.courses,
    classSize: language === "EN" && school.classSizeEn ? school.classSizeEn : school.classSize,
    duration: language === "EN" && school.durationEn ? school.durationEn : school.duration,
    accommodation: language === "EN" && school.accommodationEn ? school.accommodationEn : school.accommodation,
    suitableFor: language === "EN" && school.suitableForEn ? school.suitableForEn : school.suitableFor,
    accreditation: language === "EN" && school.accreditationEn ? school.accreditationEn : school.accreditation,
    locations: language === "EN" && school.locationsEn ? school.locationsEn : school.locations,
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader className="mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-24 h-24 bg-white rounded-lg p-2 border flex items-center justify-center">
                  <img
                    src={school.logo || "/placeholder.svg"}
                    alt={schoolData.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="flex-1">
                  <DialogTitle className="text-2xl md:text-3xl mb-2">{schoolData.name}</DialogTitle>
                  <a
                    href={school.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1 text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {school.website}
                  </a>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-6">
              {/* Address & Transport */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">{content.address}</h4>
                      <p className="text-sm text-muted-foreground">{schoolData.address}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <svg
                      className="h-5 w-5 text-primary mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                    <div>
                      <h4 className="font-semibold mb-1">{content.transport}</h4>
                      <p className="text-sm text-muted-foreground">{schoolData.transport}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Locations (if multiple) */}
              {schoolData.locations && schoolData.locations.length > 0 && (
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {content.branches}
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {schoolData.locations.map((loc, i) => (
                      <li key={i}>{loc}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Accreditation */}
              {schoolData.accreditation && (
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    {content.accreditation}
                  </h4>
                  <p className="text-sm text-muted-foreground">{schoolData.accreditation}</p>
                </div>
              )}

              {/* Courses */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  {content.courses}
                </h4>
                <div className="grid md:grid-cols-2 gap-2">
                  {schoolData.courses.map((course, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-primary text-lg">•</span>
                      <span className="text-sm">{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-primary/5 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">{content.classSize}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{schoolData.classSize}</p>
                </div>

                <div className="bg-primary/5 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">{content.duration}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{schoolData.duration}</p>
                </div>

                <div className="bg-primary/5 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Home className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">{content.accommodation}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{schoolData.accommodation}</p>
                </div>
              </div>

              {/* Suitable For */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 rounded-lg border border-primary/20">
                <div className="flex items-start gap-2">
                  <Target className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-2">{content.suitableFor}</h4>
                    <p className="text-sm text-muted-foreground">{schoolData.suitableFor}</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <a href="https://wa.me/905458503997" target="_blank" rel="noopener noreferrer" className="block">
                  <Button size="lg" className="w-full gap-2 bg-[#566238] hover:bg-[#566238]/90">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    {content.contactButton}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
