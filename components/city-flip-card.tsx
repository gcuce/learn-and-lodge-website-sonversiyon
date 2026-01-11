"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

interface CityFlipCardProps {
  name: string
  description: string
  imageUrl: string
}

export function CityFlipCard({ name, description, imageUrl }: CityFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="relative h-64 cursor-pointer perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setIsFlipped(!isFlipped)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${name} şehri hakkında bilgi`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front of card */}
        <div
          className={`absolute w-full h-full backface-hidden overflow-hidden rounded-lg shadow-md ${
            !isFlipped ? "block" : "hidden"
          }`}
        >
          <img src={imageUrl || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end">
            <h3 className="text-2xl font-bold text-white p-6 w-full">{name}</h3>
          </div>
        </div>

        {/* Back of card */}
        <Card
          className={`absolute w-full h-full backface-hidden bg-[#566238] text-white p-6 flex flex-col items-center justify-center ${
            isFlipped ? "block" : "hidden"
          }`}
          style={{ transform: "rotateY(180deg)" }}
        >
          <h3 className="text-2xl font-bold mb-4">{name}</h3>
          <p className="text-center text-white/90 leading-relaxed">{description}</p>
        </Card>
      </div>
    </div>
  )
}
