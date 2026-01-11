import type { Metadata } from "next"
import GalleryClient from "./client"

export const metadata: Metadata = {
  title: "Galeri - Learn & Lodge",
  description: "Öğrencilerimizin İngiltere deneyimlerinden fotoğraflar",
}

export default function GalleryPage() {
  return <GalleryClient />
}
